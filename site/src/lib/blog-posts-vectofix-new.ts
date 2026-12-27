import type { BlogPost } from "./blog-posts";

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

export const vectofixNewPosts: BlogPost[] = [
  // =========================================================================
  // ARTICLE 1 (EN) - How to Fix a Bad Vectorization Without Starting Over
  // =========================================================================
  make({
    slug: "how-to-fix-a-bad-vectorization-without-starting-over",
    title: "How to Fix a Bad Vectorization Without Starting Over: The Complete Decision Guide",
    metaTitle:
      "Bad Vectorization? Fix It Without Redrawing — VectoFix",
    description:
      "Your converted logo lost its small text or filled-in letters? See how to tell what went wrong, why one global slider makes it worse, and how to repair only the damaged zones.",
    date: "2026-08-20",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "You drop a client's logo into an automatic vectorizer. The outer badge looks razor-sharp, the primary icon converted cleanly, but the small tagline underneath has melted into illegible lumps. The letter counters in 'e' and 'a' are completely filled in, and a sharp spearhead has turned into a round blob.",
      },
      {
        type: "p",
        text: "At this exact moment, every graphic designer and production operator faces the same frustrating dilemma: do you throw away the entire trace and spend the next 45 minutes manually rebuilding the artwork with the Pen tool? Or do you endlessly fiddle with global sliders, watching one fix create two new distortions somewhere else?",
      },
      {
        type: "p",
        text: "There is a better path. Modern vector production relies on a simple rule: Don't re-vectorize. Repair. By diagnosing exactly where mathematical curve fitting failed, you can isolate damaged zones and restore crisp vector geometry while preserving the 90% of your file that is already perfect.",
      },
      {
        type: "h2",
        text: "Why does automatic vectorization fail on specific zones while nailing the rest?",
      },
      {
        type: "p",
        text: "To fix a bad vectorization, you must first understand why tracing software struggles with certain shapes. An image file like a PNG or JPEG is a discrete grid of coloured pixels. A vector SVG file contains no pixels; it consists of mathematical descriptions of continuous paths, defined by coordinate points and cubic Bézier curve handles.",
      },
      {
        type: "p",
        text: "When an automatic tracing algorithm converts pixels to curves, it executes three sequential mathematical operations:",
      },
      {
        type: "ul",
        items: [
          "Color quantization and edge thresholding: grouping adjacent pixels with similar luminance values into discrete polygon zones.",
          "Contour tracking: walking the perimeter of pixel boundaries to create a chain of raw Cartesian coordinates.",
          "Bézier curve fitting: calculating polynomial curves that approximate the coordinate chain within a user-defined error tolerance, such as the Douglas-Peucker or Potrace algorithms.",
        ],
      },
      {
        type: "p",
        text: "The fundamental flaw of this process is that the algorithm applies identical mathematical tolerances across the entire canvas. A tolerance threshold that perfectly smooths a broad 400-pixel circular contour will ruthlessly round off a delicate 6-pixel serif. The algorithm cannot distinguish between an intentional sharp mechanical corner and random digital noise.",
      },
      {
        type: "h2",
        text: "The three traditional responses to a bad vector trace (and why each fails)",
      },
      {
        type: "h3",
        text: "1. The global slider trap: fixing one corner while corrupting the file",
      },
      {
        type: "p",
        text: "The most common reaction is to push the global accuracy slider toward maximum. If small lettering is missing, increasing sensitivity forces the tracer to recognize finer pixel clusters. However, because that slider governs the entire image, it immediately forces the engine to trace every compression artifact and dust particle across the background.",
      },
      {
        type: "p",
        text: "The result is catastrophic file bloat: your node count jumps from 400 to 8,500. Smooth outer circles become jagged with hundreds of unnecessary anchor points. You fixed two letters, but you turned the rest of your file into an unmanageable mess that chokes vinyl cutters and laser software.",
      },
      {
        type: "h3",
        text: "2. The AI upscaler detour: hallucinated curves and wavy edges",
      },
      {
        type: "p",
        text: "Another popular workaround is feeding the low-resolution raster file into a generative AI upscaler before running the vectorizer. While upscalers do increase pixel dimensions, they do so by guessing missing data through neural network probability.",
      },
      {
        type: "p",
        text: "For organic photographs, AI upscaling works wonders. For corporate logos, typography, and technical drawings, it creates fatal errors. Straight geometric edges develop subtle organic waves, symmetrical circles become slightly egg-shaped, and tiny parallel lines merge unpredictably. The subsequent vector trace inherits all of these structural distortions.",
      },
      {
        type: "h3",
        text: "3. The complete manual redraw: pristine quality at ruinous labor cost",
      },
      {
        type: "p",
        text: "When automated tools fail, experienced designers open Adobe Illustrator, CorelDRAW, or Inkscape, lock the bitmap onto a background template layer, and pick up the Pen tool (Bézier tool). They manually click, drag control handles, and reconstruct every path from zero.",
      },
      {
        type: "p",
        text: "The output is undeniably clean, but the economics are disastrous. Spending 45 to 60 minutes redrawing a low-resolution client logo that was supposed to be a quick print job destroys studio profitability. Worse, 90% of that manual tracing simply duplicates shapes that the automatic vectorizer had already captured correctly on its very first pass.",
      },
      {
        type: "h2",
        text: "The vector recovery decision matrix: how should you handle your file?",
      },
      {
        type: "p",
        text: "Before deciding how to address a flawed vectorization, evaluate your artwork against this operational decision matrix:",
      },
      {
        type: "ul",
        items: [
          "Scenario A: Over 80% of paths are clean, but localized text, corners, or internal cutouts are deformed. Solution: Local Vector Repair. Do not re-trace the whole image; surgically correct only the affected coordinates.",
          "Scenario B: The entire raster image is smaller than 100x100 pixels with severe JPEG compression noise across all shapes. Solution: Font identification plus basic manual geometry redraw. No tracer can reconstruct geometry that does not exist.",
          "Scenario C: Complex organic artwork (e.g. vintage engraving, detailed hand sketch). Solution: Hybrid workflow. Accept automated tracing for organic textures, then apply local repair to structural borders and framing lines.",
        ],
      },
      {
        type: "h2",
        text: "How local vector repair works: the modern four-step healing protocol",
      },
      {
        type: "p",
        text: "Instead of treating vectorization as a monolithic, all-or-nothing conversion, local vector repair introduces surgical remediation. Tools like VectoFix treat an imperfect SVG as a solid foundation that simply requires targeted corrections.",
      },
      {
        type: "h3",
        text: "Step 1: Quantify divergence with an objective damage heatmap",
      },
      {
        type: "p",
        text: "Human eyes struggle to catch subtle path drift when inspecting black outlines against a white canvas. In a local repair workflow, the software immediately re-rasterizes the generated vector paths in system memory and performs an exact pixel-by-pixel mathematical subtraction against the original bitmap.",
      },
      {
        type: "p",
        text: "Areas where curves deviated from original boundaries light up in bright red on a damage heatmap. You no longer have to squint or zoom in to 1,200% across the whole design; the software points directly to the exact coordinates that require intervention.",
      },
      {
        type: "h3",
        text: "Step 2: Isolate the defective zone with a targeted brush",
      },
      {
        type: "p",
        text: "Rather than changing global parameters, you adjust a circular brush cursor using keyboard shortcuts ([ and ]) and paint exclusively over the red heatmap areas. For self-contained shapes like an emblem or a rogue letter, a 1-click MobileSAM AI selection isolates the object perimeter in milliseconds.",
      },
      {
        type: "p",
        text: "Crucially, this operation establishes an active bounding region. The 90% of the vector graphic outside this boundary is locked and completely protected against alteration.",
      },
      {
        type: "h3",
        text: "Step 3: Surgical local re-tracing at native fidelity",
      },
      {
        type: "p",
        text: "Within the isolated boundary, the repair engine re-samples the underlying raster data at high sampling density. It calculates optimized Bézier curves specifically tuned for high-frequency details, recovering sharp corner angles and opening up clogged counter-spaces without affecting outer smooth curves.",
      },
      {
        type: "h3",
        text: "Step 4: Automatic geometric stroke fusion",
      },
      {
        type: "p",
        text: "If you manually paste new vector patches into an SVG inside traditional illustration software, you end up with overlapping paths, double lines, and messy clipping masks. VectoFix executes geometric path Boolean operations automatically.",
      },
      {
        type: "p",
        text: "When your repair brush overlaps existing vector contours by 70% or more, the internal geometry engine welds the new segment into the master path. It eliminates redundant underlying anchors and ensures a single, continuous, watertight vector outline.",
      },
      {
        type: "h2",
        text: "Real-world walkthrough: repairing an artisan brewery logo in 90 seconds",
      },
      {
        type: "p",
        text: "To see the difference in production speed and file quality, consider a typical commercial assignment: an artisan brewery emblem supplied as a 500x350 pixel WebP image.",
      },
      {
        type: "p",
        text: "The logo consists of three distinct elements: a bold outer circular border, an illustration of barley ears in the center, and a delicate script font slogan arched along the bottom curve.",
      },
      {
        type: "ul",
        items: [
          "The initial automatic trace: The circular border converted with 28 clean nodes. The barley ears traced reasonably well. But the script slogan became an illegible string of blobs; the loops of the letters 'l', 'e', and 'b' were completely solid.",
          "The global slider attempt: Cranking accuracy high enough to open the script font loops caused the barley ears to explode from 210 nodes to 3,400 nodes, creating serrated, un-cuttable edges.",
          "The VectoFix local repair method: Reverting to the clean 300-node baseline, the operator pressed the Space bar to view the damage heatmap, brushed across only the script slogan, and let the local engine recalculate the letters. In 1.2 seconds, the loops opened crisply, fidelity jumped to 98.6%, and the total file remained under 450 nodes.",
        ],
      },
      {
        type: "p",
        text: "Total turnaround time: 90 seconds from file drop to export, compared to 35 minutes of manual pen tracing in Illustrator.",
      },
      {
        type: "h2",
        text: "Frequently Asked Questions About Vectorization Repair (FAQ)",
      },
      {
        type: "h3",
        text: "Why do letter counters (in 'e', 'a', 'o') fill in during automatic vectorization?",
      },
      {
        type: "p",
        text: "A letter counter is the enclosed negative space inside characters like 'e', 'a', 'o', or 'p'. When a raster image lacks sufficient resolution, anti-aliasing causes grey intermediate pixels to bridge the gap between opposing letter strokes. Tracing algorithms interpret these bridge pixels as solid fill. In VectoFix, painting locally over the text forces high-contrast edge re-sampling, cleanly separating the counter-shape from the surrounding letterform.",
      },
      {
        type: "h3",
        text: "How do I fix curved paths that look faceted or jagged after tracing?",
      },
      {
        type: "p",
        text: "Faceted curves occur when the tracing algorithm uses an excessively tight polygon approximation tolerance, inserting dozens of straight line segments instead of smooth cubic Bézier curves. Using VectoFix's 'Light' mode or applying a smoothing brush stroke replaces those micro-segments with balanced tangent handles while preserving the true apex of the curve.",
      },
      {
        type: "h3",
        text: "Will local vector repair create visible seams or breaks in my SVG?",
      },
      {
        type: "p",
        text: "No. VectoFix uses automated stroke fusion that performs mathematical union and intersection operations directly on the path coordinates. The repaired segment is spliced seamlessly into the existing path array, resulting in unified, closed paths ready for laser cutting or vinyl plotting.",
      },
      {
        type: "h3",
        text: "Why is offline, in-memory processing critical when repairing client logos?",
      },
      {
        type: "p",
        text: "Many online vector converters transmit uploaded images to external third-party cloud servers. For design agencies and manufacturing facilities handling unreleased branding, patented industrial drawings, or confidential client assets, this violates Non-Disclosure Agreements (NDAs) and data protection mandates. VectoFix operates 100% locally on your Windows computer, processing files entirely within system memory without writing unencrypted temporary files or making external network calls.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "Prevention helps too: a cleaner source gives a better trace. See our [guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) and [how to convert a JPG to SVG](/blog/convert-jpg-to-svg).",
      },
      {
        type: "p",
        text: "Related reading: [what vector repair is](/vectofix/blog/what-is-vector-repair-guide-to-vector-qa); [how to check and prepare an SVG for laser cutting](/vectofix/blog/how-to-check-and-prepare-svg-for-laser-cutting-lightburn); [why a vectorized SVG loses detail](/vectofix/blog/why-your-vectorized-svg-lost-detail); [why a bad SVG can cause problems in laser cutting](/vectofix/blog/why-a-bad-svg-can-cause-problems-in-laser-cutting).",
      },
      {
        type: "p",
        text: "Related reading: [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization), a checklist for the moment right after conversion.",
      },
      {
        type: "p",
        text: "To repair only the damaged zone without redoing everything, read [how to repair a vector trace without re-tracing the entire image](/vectofix/blog/how-to-repair-a-vector-trace-without-re-tracing-the-entire-image).",
      },
      { type: "p", text: "Related reading: when to trace automatically, by hand or with a local repair, with measurements, is covered in [automatic vectorization vs manual tracing](/vectofix/blog/automatic-vectorization-vs-manual-tracing)." },
    ],
  }),

  // =========================================================================
  // ARTICLE 2 (EN) - How to Check and Prepare an SVG for Laser Cutting: LightBurn
  // =========================================================================
  make({
    slug: "how-to-check-and-prepare-svg-for-laser-cutting-lightburn",
    title: "How to Check and Prepare an SVG for Laser Cutting: The LightBurn Pre-Flight Guide",
    metaTitle:
      "Prepare SVG for Laser Cutting & LightBurn — VectoFix",
    description:
      "A flawed SVG can ruin laser cutting materials. Learn how to audit node density, fix open paths, remove duplicates, and prepare clean vector files for CNC.",
    date: "2026-08-22",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "You download or trace an SVG logo, open it in LightBurn or RDWorks, frame your sheet of 3mm birch plywood or acrylic, and hit Start. Instead of gliding smoothly along clean curves, your laser head stutters, chatters mechanically, and hesitates at every millimeter.",
      },
      {
        type: "p",
        text: "When you pull the finished piece off the honeycombed bed, the result is heartbreaking: scorched charred edges, melted acrylic burrs, corners that failed to cut through completely, and tiny burn holes where the laser paused. Yet when you inspect the file on your computer screen, the graphic looks perfectly smooth.",
      },
      {
        type: "p",
        text: "This disparity happens because computer displays and laser cutters read SVG files in fundamentally different ways. A graphic designer's monitor cares only about what pixels are painted. A laser motion controller executes physical coordinate commands in sequence. To achieve clean, fast, professional laser cuts, you must conduct a rigorous pre-flight check before your file ever reaches the machine.",
      },
      {
        type: "h2",
        text: "Why visual vector rendering is completely different from physical CNC toolpaths",
      },
      {
        type: "p",
        text: "When a web browser or design application displays an SVG, its rendering engine (such as Skia or DirectWrite) evaluates mathematical curve equations and colors the interior pixels. It does not matter whether a circle is defined by 4 smooth Bézier nodes or 2,500 tiny straight lines; to your retina, both look round.",
      },
      {
        type: "p",
        text: "A laser cutter, CNC router, or plasma table does not 'render' shapes. Its motion controller (Ruida, GRBL, Smoothieware, or DSP) translates vector paths into machine instructions (G-code or proprietary pulse commands) that govern physical stepper or servo motors:",
      },
      {
        type: "ul",
        items: [
          "Every node represents a required acceleration, deceleration, or direction change command.",
          "Every open vector loop forces the laser head to turn off its beam, rapid-traverse to a new position, and fire again.",
          "Every duplicate vector line causes the focused laser beam to trace the exact same kerf twice, depositing double the heat into the material.",
        ],
      },
      {
        type: "h2",
        text: "The four silent vector defects that destroy laser cutting projects",
      },
      {
        type: "h3",
        text: "1. Node explosion: the cause of machine shuddering and scorched edges",
      },
      {
        type: "p",
        text: "Standard raster-to-SVG converters frequently output between 5,000 and 20,000 nodes for a single decorative graphic. When a motion controller encounters thousands of nodes spaced fractions of a millimeter apart, its velocity planning buffer overflows.",
      },
      {
        type: "p",
        text: "The machine cannot maintain constant cutting speed. The laser head decelerates to near zero at every point, creating microscopic pauses. Because the laser tube continues emitting high-energy thermal radiation while the head slows down, excessive heat builds up in the cut channel (kerf). On wood, this produces dark carbon scorching; on acrylic, it causes localized boiling and white crystalline ridges.",
      },
      {
        type: "h3",
        text: "2. Open, unjoined paths: parts that refuse to drop out of the sheet",
      },
      {
        type: "p",
        text: "A path can look completely closed on screen while actually consisting of multiple disconnected path segments whose endpoints merely overlap visually. Software like Illustrator fills the interior with color regardless.",
      },
      {
        type: "p",
        text: "In LightBurn, if a vector loop is open by even 0.01 mm, the software treats it as a line cut rather than an enclosed boundary. The laser head will cut the perimeter but stop right before connecting the start and end points. When you attempt to remove the cut part, it remains firmly anchored to the parent sheet, requiring knife prying that snaps delicate details.",
      },
      {
        type: "h3",
        text: "3. Duplicate overlapping vectors: double burns and flare-up fires",
      },
      {
        type: "p",
        text: "When automatic vectorizers trace two adjacent color regions, they often generate a separate closed boundary for each color. Along the boundary where both shapes touch, the algorithm draws two identical lines directly on top of one another.",
      },
      {
        type: "p",
        text: "Your laser software will faithfully send the laser head across that exact seam twice. The second pass fires directly into an empty, pre-cut slot, blowing sparks into the exhaust, widening the kerf, and frequently causing flare-ups that scorch the underside of your workpiece.",
      },
      {
        type: "h3",
        text: "4. Stray micro-paths and compression dust artifacts",
      },
      {
        type: "p",
        text: "Low-quality JPEG source images contain subtle compression blocks. When traced automatically, these microscopic artifacts turn into dozens of tiny closed shapes measuring 0.05 mm across, invisible unless you zoom in to 3,000%.",
      },
      {
        type: "p",
        text: "Your laser machine will dutifully spend minutes darting back and forth across the workspace, firing rapid micro-bursts into empty space, drastically increasing overall job time and introducing unnecessary mechanical wear.",
      },
      {
        type: "h2",
        text: "The five-point workshop pre-flight checklist for LightBurn users",
      },
      {
        type: "p",
        text: "Before sending any SVG file to your laser machine, run through this five-point pre-flight verification:",
      },
      {
        type: "h3",
        text: "Check 1: Audit your node budget",
      },
      {
        type: "p",
        text: "A clean commercial logo or decorative sign should rarely exceed 300 to 1,000 nodes total. In LightBurn, select your shape and press Edit Nodes (shortcut: ~ or click the Node Edit icon). If the outline appears solid blue with densely packed squares, the file must be simplified before cutting.",
      },
      {
        type: "h3",
        text: "Check 2: Verify watertight path closure",
      },
      {
        type: "p",
        text: "In LightBurn, use Edit > Select open shapes. If any elements highlight, select them and execute Edit > Auto-Join selected shapes (Alt+J). If segments still fail to close due to geometric gaps, they must be welded or repaired at the vector level.",
      },
      {
        type: "h3",
        text: "Check 3: Eliminate overlapping lines and duplicate vectors",
      },
      {
        type: "p",
        text: "Run Edit > Delete Duplicates (Alt+D) in LightBurn to purge identical stacked lines. For shared boundaries between adjoining shapes, use Boolean union or stroke fusion tools to merge overlapping paths into a single common cutline.",
      },
      {
        type: "h3",
        text: "Check 4: Check kerf offset and thin-bridge structural integrity",
      },
      {
        type: "p",
        text: "Remember that the laser beam has a physical width (typically 0.08 mm to 0.20 mm depending on lens focal length and focus). If two cut lines in your SVG are separated by only 0.1 mm, the kerf from both cuts will overlap, obliterating the material between them. Maintain a minimum bridge width of at least 1.0 mm for wood and acrylic.",
      },
      {
        type: "h3",
        text: "Check 5: Color-code layers by operation order",
      },
      {
        type: "p",
        text: "Always organize your SVG paths into distinct colors corresponding to production sequence: Engrave first (black/blue), internal detail cuts second (red), and final external perimeter cuts last (green). Cutting the exterior first allows parts to drop slightly or shift on the bed, ruining internal alignment.",
      },
      {
        type: "h2",
        text: "How VectoFix acts as a dedicated digital pre-flight bench for laser makers",
      },
      {
        type: "p",
        text: "Instead of discovering vector defects after burning a 40-dollar sheet of hardwood, VectoFix provides laser operators with an integrated quality assurance environment:",
      },
      {
        type: "ul",
        items: [
          "Live Node Counter & Fidelity Indicator: As you adjust or retouch artwork, VectoFix displays the exact node count alongside a mathematical fidelity percentage. You instantly see whether a curve is technically lean and machine-ready.",
          "Light Mode Optimization: Switch to Light mode to generate streamlined vector paths with up to 70% fewer anchor points, engineered specifically for high-speed continuous laser trajectories.",
          "Automated Geometric Stroke Fusion: When you repair or redraw sections with the magic brush, VectoFix automatically welds overlapping contours and purges duplicate underlying segments, eliminating double-cut lines.",
          "100% Watertight Closed Loops: Repaired paths are mathematically sealed into unified SVG elements that import into LightBurn with zero open-path warnings.",
        ],
      },
      {
        type: "h2",
        text: "Frequently Asked Questions About Laser Vector Preparation (FAQ)",
      },
      {
        type: "h3",
        text: "What is an acceptable node count for laser cutting an SVG in LightBurn?",
      },
      {
        type: "p",
        text: "For standard lettering and clean geometric logos, aim for 2 to 4 nodes per curve segment, or roughly 150 to 500 nodes for a complete design. Complex decorative scrollwork or wildlife silhouettes may require 800 to 1,500 nodes. Any file exceeding 5,000 nodes will almost certainly cause motion stuttering on GRBL or DSP controllers.",
      },
      {
        type: "h3",
        text: "Why does my laser cut fine on straight lines but burn heavily on curves?",
      },
      {
        type: "p",
        text: "This occurs when curves are constructed from hundreds of micro-nodes. On long straight paths, the machine accelerates to its commanded feed rate. On overloaded curves, the controller constantly decelerates to process incoming waypoint coordinates, causing the laser head to linger and scorch the material.",
      },
      {
        type: "h3",
        text: "Can I use VectoFix on my laser files before purchasing a license?",
      },
      {
        type: "p",
        text: "Yes. VectoFix offers a full trial featuring 3 free, unwatermarked HD exports. You can load your client's bitmap, repair the vectorization, export the clean SVG, and test the cut directly in LightBurn on your laser machine to verify smooth motion and clean edges before buying.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "If your SVG comes from a bitmap, start with our [guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide); and for print or cutting, see [why printers ask for vector files](/blog/why-printers-ask-for-vector-files).",
      },
      {
        type: "p",
        text: "Related reading: [how to fix a bad vectorization without starting over](/vectofix/blog/how-to-fix-a-bad-vectorization-without-starting-over); [what vector repair is](/vectofix/blog/what-is-vector-repair-guide-to-vector-qa); [why a vectorized SVG loses detail](/vectofix/blog/why-your-vectorized-svg-lost-detail); [the 10-point checklist before laser cutting](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter).",
      },
      {
        type: "p",
        text: "Related reading: [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines).",
      },
      { type: "p", text: "Going further: why a hole that looks empty may not be one: [How to fix broken or incorrect SVG paths](/vectofix/blog/how-to-fix-broken-or-incorrect-svg-paths)." },
    ],
  }),

  // =========================================================================
  // ARTICLE 3 (EN) - What Is Vector Repair? The Missing Step
  // =========================================================================
  make({
    slug: "what-is-vector-repair-guide-to-vector-qa",
    title: "What Is Vector Repair? The Missing Step Between Tracing and Production",
    metaTitle:
      "Vector Repair (Vector Rework) Explained — VectoFix",
    description:
      "Vector repair, or vector rework, is the check-and-fix step after auto-tracing: measure where the SVG drifted from the source, then repair only those zones before production.",
    date: "2026-08-25",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "In 1989, Adobe released Streamline, the world's first widely adopted automated raster-to-vector software. Over the subsequent three and a half decades, through CorelTRACE, Inkscape's Potrace engine, and Illustrator's Image Trace, the basic operational model of vectorization has remained completely unchanged.",
      },
      {
        type: "p",
        text: "That legacy model is an all-or-nothing black box: you feed a bitmap image into an algorithm, pick a couple of global sliders, and pray that the output looks acceptable. If 95% of your logo converts brilliantly but 5% comes out warped, the software gives you only two choices: adjust a slider that recalculates the entire image and ruins what was already good, or delete the trace and redraw everything with the Pen tool.",
      },
      {
        type: "p",
        text: "This binary trap is the single biggest productivity bottleneck in modern vector design. The solution is not another generic tracing algorithm. The solution is an entirely new category of tooling: Vector Repair and Quality Assurance.",
      },
      {
        type: "h2",
        text: "Defining vector repair: how does it differ from traditional vectorization?",
      },
      {
        type: "p",
        text: "To understand the difference, consider how physical manufacturing works. When a CNC milling machine cuts an aluminum chassis, quality control technicians do not simply throw away a near-perfect part because one screw hole is 0.2 mm off-center. They mount the piece on a rework bench and make a surgical adjustment.",
      },
      {
        type: "p",
        text: "In digital graphics, vector software has lacked that rework bench:",
      },
      {
        type: "ul",
        items: [
          "Traditional Vectorization is generation: It analyzes an entire pixel matrix from scratch and attempts to guess mathematical curves across millions of pixels simultaneously.",
          "Vector Repair is Quality Assurance and Healing: It treats the initial vectorization as a diagnostic baseline, objectively identifies deviations from the source bitmap, and surgically rectifies flawed paths while locking pristine regions in place.",
        ],
      },
      {
        type: "p",
        text: "The core philosophy is simple: Don't re-vectorize. Repair.",
      },
      {
        type: "h2",
        text: "The three technical pillars of vector quality assurance (Vector QA)",
      },
      {
        type: "h3",
        text: "Pillar 1: Mathematical error quantification (the Delta calculation)",
      },
      {
        type: "p",
        text: "No human designer can reliably detect a 2-pixel contour drift by eyeballing black vector paths on a monitor. True Quality Assurance requires mathematical verification.",
      },
      {
        type: "p",
        text: "VectoFix performs in-memory re-rasterization of the generated SVG curves, matching the native pixel grid of the source image. It computes the mathematical difference between both matrices across every coordinate. The software calculates an objective fidelity percentage (e.g. 98.4%), giving operators an empirical quality benchmark before the file ever touches a cutting machine.",
      },
      {
        type: "h3",
        text: "Pillar 2: Spatial defect localization (the Damage Heatmap)",
      },
      {
        type: "p",
        text: "Rather than leaving designers to hunt for imperfections with the zoom tool, Vector QA visualizes error density. A live damage heatmap illuminates path divergence in bright red overlay.",
      },
      {
        type: "p",
        text: "At a single glance, an operator sees precisely where the algorithm smoothed out an essential serif, closed a typography loop, or miscalculated an acute corner angle. You immediately know exactly where your attention is required.",
      },
      {
        type: "h3",
        text: "Pillar 3: Non-destructive local re-sampling and geometric stroke fusion",
      },
      {
        type: "p",
        text: "Once a defective region is identified, you do not adjust global sliders. Using a magic repair brush or 1-click AI segmentation (such as local MobileSAM), you define a localized bounding box around the defect.",
      },
      {
        type: "p",
        text: "The software re-samples pixels inside that perimeter at high sampling resolution, calculates optimized Bézier curves, and splices the new path array seamlessly into the master SVG. An automated geometric fusion engine merges overlapping path segments, preventing multi-layered XML bloat and maintaining a lean node budget.",
      },
      {
        type: "h2",
        text: "The modern production triptych: eliminating workflow bottlenecks",
      },
      {
        type: "p",
        text: "In leading sign studios, embroidery houses, and design agencies, production pipelines are structured into a clean three-stage ecosystem:",
      },
      {
        type: "ul",
        items: [
          "Stage 1: Creation & Rapid Tracing (VectorPop / Native Vectorizers) — Rapidly generate the initial vector foundation from low-res bitmaps, scans, or client photos.",
          "Stage 2: Vector QA & Surgical Repair (VectoFix) — Inspect path fidelity against the source, audit node count, eliminate duplicate vectors, and repair flawed details in seconds.",
          "Stage 3: Physical Fabrication (Illustrator / LightBurn / Wilcom / Roland) — Execute laser cutting, vinyl weeding, industrial embroidery, or large-format printing with zero file errors.",
        ],
      },
      {
        type: "p",
        text: "By introducing dedicated Vector QA between tracing and fabrication, businesses eliminate the dreaded 'shop-floor reject'—where expensive materials are wasted because a vector file contained invisible defects.",
      },
      {
        type: "h2",
        text: "Why local, offline execution is non-negotiable for professional vector workflows",
      },
      {
        type: "p",
        text: "Many modern software utilities have shifted to cloud-based software-as-a-service models. For vectorization and repair, cloud processing presents two severe liabilities:",
      },
      {
        type: "ul",
        items: [
          "Client Confidentiality & NDA Compliance: Graphic agencies and manufacturers frequently work with unannounced trademarks, prototype packaging, and proprietary CAD sketches. Uploading these assets to third-party cloud servers risks security breaches and violates client NDAs. VectoFix operates 100% locally on your Windows PC.",
          "Latency and In-Memory Speed: Uploading high-res bitmaps, waiting for cloud queues, and downloading resulting SVGs introduces 10 to 30 seconds of lag per iteration. VectoFix executes entirely in system RAM, achieving a +38% speed advantage and delivering instantaneous, zero-latency brush feedback.",
        ],
      },
      {
        type: "h2",
        text: "Frequently Asked Questions About Vector Repair (FAQ)",
      },
      {
        type: "h3",
        text: "Is Vector Repair the same thing as editing anchor points in Adobe Illustrator?",
      },
      {
        type: "p",
        text: "No. In Illustrator, editing an anchor point requires manually dragging handles, inserting points, and visually guessing where the curve should land. Vector Repair in VectoFix grounds every path calculation in the underlying source bitmap: when you paint with the repair brush, the software mathematically recalculates the true boundary from the original pixel data, restoring accuracy automatically.",
      },
      {
        type: "h3",
        text: "Can I use VectoFix to repair SVGs generated by other vectorizer software?",
      },
      {
        type: "p",
        text: "Yes, but not by editing the original paths. When you open an SVG, VectoFix turns it into an image, then traces it again. You can then check the damage map, repaint weak areas with the brush and export a new SVG. The original nodes, layers and object names are not kept. You cannot load a source image and an existing SVG together: if you still have the original image, start from it, because the result will be more faithful.",
      },
      {
        type: "h3",
        text: "What makes VectoFix's local AI (MobileSAM) different from cloud AI generators?",
      },
      {
        type: "p",
        text: "Generative cloud AI creates images from statistical probability, often hallucinating details that were never in your original logo. VectoFix uses an embedded, lightweight Segment Anything Model (MobileSAM) that runs completely offline on your Windows CPU. It does not invent new shapes; it performs high-precision geometric boundary segmentation in under 35 milliseconds.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "For the vectorization step that comes before repair, read our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide).",
      },
      {
        type: "p",
        text: "Related reading: [what VectoFix is and what it repairs](/vectofix/blog/introducing-vectofix); [how to fix a bad vectorization without starting over](/vectofix/blog/how-to-fix-a-bad-vectorization-without-starting-over); [how to check and prepare an SVG for laser cutting](/vectofix/blog/how-to-check-and-prepare-svg-for-laser-cutting-lightburn).",
      },
      { type: "p", text: "Related reading: [how to check an SVG before production](/vectofix/blog/how-to-check-an-svg-before-production), where we test four checks against ten planted defects." },
    ],
  }),

  // =========================================================================
  // ARTICLE 1 (FR) - Comment réparer une mauvaise vectorisation sans tout recommencer
  // =========================================================================
  make({
    slug: "comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer",
    title: "Comment réparer une mauvaise vectorisation sans tout recommencer : Le guide pratique",
    metaTitle:
      "Réparer une vectorisation sans recommencer — VectoFix",
    description:
      "Ne perdez plus 45 min à redessiner à la plume des tracés vectoriels déformés. Diagnostiquez les dérives et réparez localement vos fichiers SVG sur Windows.",
    date: "2026-08-20",
    author: "Équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Vous venez de glisser le logo d'un client dans votre outil de vectorisation automatique habituel. Le badge principal est net, les bordures extérieures sont impeccables, mais le slogan en bas est méconnaissable : les lettres sont soudées entre elles, les contreformes des 'e' et des 'a' sont bouchées, et une pointe de flèche acérée est devenue un moignon arrondi.",
      },
      {
        type: "p",
        text: "À cet instant précis, tout graphiste ou opérateur d'atelier se heurte au même dilemme décourageant : faut-il jeter tout le tracé à la corbeille et passer 45 minutes à redessiner le logo point par point à la plume ? Ou faut-il s'acharner sur les curseurs globaux de lissage et de précision, au risque de détruire ce qui était déjà parfaitement vectorisé ?",
      },
      {
        type: "p",
        text: "Il existe une troisième voie, beaucoup plus rentable et rapide : Ne re-vectorisez pas. Réparez. En comprenant exactement pourquoi l'algorithme a dévié, vous pouvez isoler la zone dégradée et restaurer une géométrie vectorielle irréprochable sans toucher aux 90% du fichier qui sont déjà parfaits.",
      },
      {
        type: "h2",
        text: "Pourquoi la vectorisation automatique rate-t-elle certains détails tout en réussissant le reste ?",
      },
      {
        type: "p",
        text: "Pour réparer efficacement un tracé vectoriel, il faut d'abord comprendre le fonctionnement interne des algorithmes de conversion raster → vectoriel. Une image matricielle (PNG, JPG) est une grille fixe de pixels colorés. Un fichier vectoriel SVG ne contient aucun pixel : il est composé de descriptions mathématiques précises de courbes de Bézier continues définies par des points d'ancrage et des tangentes de contrôle.",
      },
      {
        type: "p",
        text: "Lors d'une vectorisation automatique classique, le moteur exécute trois opérations mathématiques successives :",
      },
      {
        type: "ul",
        items: [
          "La quantification des couleurs et le seuillage : regroupement des pixels voisins de teinte similaire en zones polygonales distinctes.",
          "La détection des contours : parcours des limites de pixels pour construire une chaîne de coordonnées cartésiennes brutes.",
          "L'ajustement des courbes de Bézier : calcul de polynômes mathématiques lissant la chaîne de points selon un seuil de tolérance global (algorithmes de type Douglas-Peucker ou Potrace).",
        ],
      },
      {
        type: "p",
        text: "La faille majeure de ce procédé réside dans son uniformité : le même seuil d'erreur mathématique s'applique aveuglément à toute l'image. Un réglage de lissage parfaitement adapté à un grand cercle extérieur de 500 pixels va impitoyablement écraser un empattement typographique de 5 pixels. L'algorithme est incapable de faire la différence entre un angle aigu volontaire et un pixel de bruit parasite.",
      },
      {
        type: "h2",
        text: "Les trois réactions habituelles face à un mauvais tracé (et pourquoi elles échouent)",
      },
      {
        type: "h3",
        text: "1. Le piège des curseurs globaux : réparer un détail en détruisant le fichier",
      },
      {
        type: "p",
        text: "Le réflexe le plus courant consiste à pousser le curseur de précision ou de détail au maximum dans le panneau de vectorisation. Si un texte est flou, augmenter la sensibilité force le moteur à reconnaître des contrastes plus subtils. Mais comme ce réglage est global, il force aussi le logiciel à vectoriser le moindre grain de compression JPEG dans les zones blanches.",
      },
      {
        type: "p",
        text: "Le résultat est catastrophique pour la production : votre fichier passe subitement de 300 à 7 000 nœuds. Vos courbes fluides deviennent des lignes en dents de scie chargées d'aspérités. Vous avez sauvé deux lettres, mais vous avez rendu votre fichier inutilisable pour la découpeuse laser ou le traceur vinyle.",
      },
      {
        type: "h3",
        text: "2. Le détour par les agrandisseurs IA : hallucinations et courbes ondulées",
      },
      {
        type: "p",
        text: "Certains utilisateurs tentent de faire passer le logo basse définition dans un upscaler IA avant de lancer la vectorisation. Si ces outils améliorent l'aspect visuel d'une photo, ils fonctionnent par probabilité générative et inventent littéralement de la matière inexistante.",
      },
      {
        type: "p",
        text: "Sur un logo géométrique, une typographie ou un plan technique, l'IA générative produit des micro-ondulations imprévisibles sur les segments droits et déforme la symétrie des cercles. Le tracé vectoriel qui en découle hérite de toutes ces déformations.",
      },
      {
        type: "h3",
        text: "3. Le redessin intégral à la plume : qualité maximale mais gouffre temporel",
      },
      {
        type: "p",
        text: "Face aux échecs répétés des outils automatiques, le graphiste expérimenté finit par ouvrir Illustrator, verrouiller l'image sur un calque modèle et redessiner l'intégralité du logo à l'outil Plume.",
      },
      {
        type: "p",
        text: "Le rendu final est parfait, mais le coût de main-d'œuvre est démesuré. Passer 45 à 60 minutes à tracer à la main un fichier client facturé pour un marquage rapide détruit la marge de l'atelier. Surtout, 90% de ce temps est gaspillé à redessiner des formes géométriques que le vectoriseur avait déjà parfaitement capturées dès la première seconde.",
      },
      {
        type: "h2",
        text: "La matrice de décision vectorielle : quelle méthode choisir pour votre fichier ?",
      },
      {
        type: "p",
        text: "Pour traiter vos fichiers sans perte de temps, appuyez-vous sur cette matrice opérationnelle :",
      },
      {
        type: "ul",
        items: [
          "Cas A : Plus de 80% des formes sont propres, mais des textes, des angles ou des détails précis sont déformés. Solution : Réparation vectorielle locale (VectoFix). Verrouillez le tracé existant et corrigez chirurgicalement la zone défaillante.",
          "Cas B : L'image source fait moins de 80x80 pixels avec une bouillie de compression JPEG totale. Solution : Identification typographique (WhatTheFont) et reconstruction géométrique basique. Aucun algorithme ne peut deviner des données absentes.",
          "Cas C : Illustration complexe ou gravure ancienne riche en hachures. Solution : Approche hybride. Conservez la vectorisation automatique pour les textures et réparez localement les contours structurants et lettrages.",
        ],
      },
      {
        type: "h2",
        text: "Comment fonctionne la réparation vectorielle locale : le protocole en 4 étapes",
      },
      {
        type: "p",
        text: "Plutôt que d'envisager la vectorisation comme un bloc monolithique qu'il faut réussir du premier coup ou recommencer, la réparation vectorielle locale introduit une étape de retouche ciblée.",
      },
      {
        type: "h3",
        text: "Étape 1 : Visualiser les écarts grâce à la carte thermique de fidélité",
      },
      {
        type: "p",
        text: "L'œil humain a du mal à mesurer un décalage de tracé de 2 pixels en regardant des lignes noires sur fond blanc. VectoFix restitue en mémoire vive le rendu matriciel exact du tracé SVG généré et le soustrait pixel par pixel à l'image originale.",
      },
      {
        type: "p",
        text: "Les zones où le tracé dérive s'illuminent instantanément en rouge vif sur une carte d'écart interactive. Une pression sur la touche Espace affiche l'image source en surimpression directe. Vous savez précisément où intervenir sans perdre de temps à inspecter chaque recoin à 1 600% de zoom.",
      },
      {
        type: "h3",
        text: "Étape 2 : Isoler la zone problématique avec le pinceau magique",
      },
      {
        type: "p",
        text: "Ajustez le diamètre de votre pinceau avec les touches de raccourci [ et ] et peignez uniquement sur la zone rouge dégradée. Pour une forme autonome comme un macaron ou une lettre isolée, un simple clic avec l'outil IA MobileSAM intégré sélectionne le contour en moins de 35 millisecondes.",
      },
      {
        type: "p",
        text: "Cette sélection crée une frontière active : tout le reste du document vectoriel reste strictement verrouillé et préservé de toute altération.",
      },
      {
        type: "h3",
        text: "Étape 3 : Recalcul haute précision à l'échelle locale",
      },
      {
        type: "p",
        text: "À l'intérieur de la zone délimitée, le moteur VectoFix ré-échantillonne la source avec une densité de calcul accrue. Il reconstruit les courbes de Bézier avec un niveau de fidélité de 60 à 80% supérieur, restituant les angles vifs et débouchant les contreformes typographiques sans affecter les grands aplats extérieurs.",
      },
      {
        type: "h3",
        text: "Étape 4 : Fusion géométrique automatique des tracés",
      },
      {
        type: "p",
        text: "Dans un logiciel de dessin traditionnel, ajouter un morceau de tracé par-dessus un autre crée des calques superposés, des lignes doubles et des masques complexes. VectoFix intègre un moteur de fusion géométrique booléenne automatique.",
      },
      {
        type: "p",
        text: "Dès que votre retouche chevauche le contour existant à plus de 70%, les segments sont soudés mathématiquement. Les points d'ancrage sous-jacents inutiles sont supprimés, produisant un tracé unifié, continu et techniquement irréprochable.",
      },
      {
        type: "h2",
        text: "Exemple concret d'atelier : sauver le logo d'une brasserie artisanale en 90 secondes",
      },
      {
        type: "p",
        text: "Prenons un cas client quotidien en atelier de marquage : le logo d'une brasserie artisanale fourni au format WebP de 500x350 pixels.",
      },
      {
        type: "p",
        text: "Le visuel comprend trois composants : un cercle extérieur épais, un épi d'orge gravé au centre, et un slogan en typographie manuscrite fine courbé sur la partie basse.",
      },
      {
        type: "ul",
        items: [
          "Le tracé automatique initial : Le cercle extérieur et l'épi d'orge sont vectorisés proprement avec 240 nœuds. En revanche, le slogan manuscrit est méconnaissable : les boucles des lettres 'b', 'l' et 'e' sont devenues des taches noires compactes.",
          "La tentative de réglage global : Pousser la précision globale débouche les lettres, mais fait exploser le nombre de nœuds de l'épi d'orge à 4 100 nœuds, créant une ligne hachurée impossible à découper proprement au plotter.",
          "La méthode VectoFix : L'opérateur charge le fichier, active la carte thermique, passe un coup de pinceau magique uniquement sur le texte manuscrit en mode Fidèle. En 1,4 seconde, les boucles typographiques s'ouvrent avec netteté, le score de fidélité atteint 98,7%, et le fichier final ne compte que 390 nœuds légers.",
        ],
      },
      {
        type: "p",
        text: "Temps total d'exécution : 90 secondes montre en main, contre 35 minutes de redessin à la plume dans Illustrator.",
      },
      {
        type: "h2",
        text: "Questions fréquentes sur la réparation vectorielle (FAQ)",
      },
      {
        type: "h3",
        text: "Pourquoi les intérieurs de lettres ('e', 'a', 'o') se bouchent-ils à la vectorisation ?",
      },
      {
        type: "p",
        text: "Une contreforme est l'espace négatif intérieur d'un caractère. Lorsque l'image manque de résolution, l'anti-aliasing crée des pixels intermédiaires gris qui comblent l'espace entre les deux traits de la lettre. Le vectoriseur interprète ce gris comme un plein continu. Dans VectoFix, passer le pinceau localement sur le mot force un ré-échantillonage à contraste élevé qui sépare immédiatement l'espace intérieur du contour de la lettre.",
      },
      {
        type: "h3",
        text: "Comment corriger des courbes qui apparaissent crénelées ou facettées après conversion ?",
      },
      {
        type: "p",
        text: "Ce défaut se produit lorsque la tolérance de l'algorithme est trop stricte, découpant l'arrondi en dizaines de micro-segments droits au lieu d'une courbe de Bézier continue. Le mode 'Léger' de VectoFix ou un coup de pinceau lissant remplace ces facettes par des tangentes fluides et équilibrées tout en respectant l'enveloppe exacte de la forme.",
      },
      {
        type: "h3",
        text: "La réparation locale crée-t-elle des coutures ou des raccords visibles dans le SVG ?",
      },
      {
        type: "p",
        text: "Non. Grâce à son moteur de fusion automatique, VectoFix opère une union géométrique directe entre le nouveau segment et le tracé existant. Le résultat exporté est un tracé vectoriel monolithique, sans calque fantôme ni raccord perceptible.",
      },
      {
        type: "h3",
        text: "Pourquoi le traitement 100% local en mémoire est-il capital pour les logos de clients ?",
      },
      {
        type: "p",
        text: "Les convertisseurs en ligne gratuits envoient vos images sur des serveurs distants tiers, ce qui constitue une violation grave de la confidentialité pour les agences soumises à des accords de non-divulgation (NDA) ou traitant des marques non encore déposées. VectoFix fonctionne à 100% en local sur votre PC Windows et effectue tous ses calculs directement en mémoire vive, garantissant une étanchéité totale de vos données.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "La prévention aide aussi : une meilleure source donne un meilleur tracé. Voyez notre [guide pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) et [comment convertir un JPG en SVG](/blog/convertir-jpg-en-svg).",
      },
      {
        type: "p",
        text: "À lire aussi : [ce qu'est la réparation vectorielle](/vectofix/blog/qu-est-ce-que-la-reparation-vectorielle-guide-vector-qa) ; [comment préparer un SVG pour la découpe laser](/vectofix/blog/comment-preparer-un-svg-pour-la-decoupe-laser-lightburn) ; [pourquoi un SVG vectorisé perd du détail](/vectofix/blog/pourquoi-votre-svg-vectorise-a-perdu-du-detail) ; [pourquoi un mauvais SVG pose problème en découpe laser](/vectofix/blog/pourquoi-un-mauvais-svg-pose-probleme-en-decoupe-laser).",
      },
      {
        type: "p",
        text: "À lire aussi : [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique), une checklist pour l'instant qui suit la conversion.",
      },
      {
        type: "p",
        text: "Pour ne réparer que la zone abîmée sans tout refaire, lisez [comment réparer un tracé vectoriel sans retracer toute l'image](/vectofix/blog/reparer-un-trace-vectoriel-sans-retracer-toute-l-image).",
      },
      { type: "p", text: "À lire aussi : quand vectoriser automatiquement, tracer à la main ou réparer localement, avec des mesures, est traité dans [vectorisation automatique ou traçage manuel](/vectofix/blog/vectorisation-automatique-ou-tracage-manuel)." },
    ],
  }),

  // =========================================================================
  // ARTICLE 2 (FR) - Comment préparer un SVG pour la découpe laser : LightBurn
  // =========================================================================
  make({
    slug: "comment-preparer-un-svg-pour-la-decoupe-laser-lightburn",
    title: "Comment préparer un SVG pour la découpe laser : Le guide de contrôle LightBurn",
    metaTitle:
      "Préparer un SVG pour la découpe laser — VectoFix",
    description:
      "Un tracé SVG imparfait peut gâcher vos matériaux laser. Apprenez à auditer les nœuds, fermer les tracés et préparer vos fichiers pour LightBurn et CNC.",
    date: "2026-08-22",
    author: "Équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Vous venez de télécharger ou de vectoriser un logo en SVG. Vous le chargez dans LightBurn ou RDWorks, vous placez votre plaque de contreplaqué bouleau de 3 mm ou votre feuille d'acrylique, et vous lancez le travail. Mais au lieu de glisser avec fluidité, la tête de votre laser se met à saccader, vibre bruyamment et marque un temps d'arrêt à chaque millimètre.",
      },
      {
        type: "p",
        text: "En sortant la pièce de la machine, le constat est sans appel : les arêtes sont noircies et brûlées, l'acrylique présente des bourrelets fondus, et certaines découpes ne se détachent pas parce que les tracés ne sont pas fermés. Pourtant, sur l'écran de votre ordinateur, le fichier SVG semblait parfaitement net et sans aucun défaut.",
      },
      {
        type: "p",
        text: "Cet écart s'explique simplement : un écran d'ordinateur et une machine de découpe laser n'interprètent pas un fichier SVG de la même façon. Un écran se contente d'afficher des pixels colorés. Un contrôleur laser, lui, exécute une trajectoire cinématique physique. Pour obtenir des découpes nettes, rapides et sans brûlure, un contrôle pré-vol rigoureux de votre fichier vectoriel est obligatoire avant tout lancement machine.",
      },
      {
        type: "h2",
        text: "Pourquoi le rendu visuel à l'écran est totalement différent d'une trajectoire physique CNC",
      },
      {
        type: "p",
        text: "Lorsqu'un navigateur web ou un logiciel de graphisme affiche un tracé vectoriel, son moteur de rendu calcule l'équation mathématique des courbes et colorie les pixels correspondants. Que votre cercle soit composé de 4 points d'ancrage Bézier ou de 3 000 micro-segments droits, votre œil verra exactement la même forme ronde.",
      },
      {
        type: "p",
        text: "Une découpeuse laser, une fraiseuse CNC ou un traceur vinyle n'affichent rien : leur contrôleur de mouvement (Ruida, GRBL, DSP) convertit les coordonnées du SVG en ordres mécaniques physiques (G-code ou trains d'impulsions) transmis aux moteurs pas-à-pas :",
      },
      {
        type: "ul",
        items: [
          "Chaque nœud vectoriel impose au contrôleur un calcul d'accélération, de décélération ou de consigne de trajectoire.",
          "Chaque tracé ouvert oblige la tête laser à couper son faisceau, effectuer un déplacement rapide et se rallumer.",
          "Chaque ligne dupliquée superposée force le faisceau laser à passer deux fois exactement au même endroit, doublant la chaleur injectée dans le matériau.",
        ],
      },
      {
        type: "h2",
        text: "Les quatre défauts vectoriels invisibles qui détruisent les découpes laser",
      },
      {
        type: "h3",
        text: "1. L'explosion du nombre de nœuds : saccades mécaniques et brûlures de matière",
      },
      {
        type: "p",
        text: "Les vectoriseurs automatiques génériques produisent couramment entre 5 000 et 20 000 nœuds pour un simple motif décoratif. Face à cette avalanche de coordonnées espacées de quelques centièmes de millimètre, la mémoire tampon du contrôleur laser sature immédiatement.",
      },
      {
        type: "p",
        text: "Incapable d'anticiper la vitesse, la tête laser ralentit brutalement à chaque point. Comme le tube laser continue d'émettre sa puissance thermique pendant ces micro-pauses, la fente de découpe (le kerf) surchauffe. Sur le bois, cela engendre d'épaisses traces de suie noire ; sur l'acrylique, la matière se met à bouillir et produit des bavures rugueuses.",
      },
      {
        type: "h3",
        text: "2. Les tracés ouverts non soudés : des pièces impossibles à démouler",
      },
      {
        type: "p",
        text: "Un tracé peut sembler parfaitement bouclé à l'écran alors qu'il est en réalité constitué de segments disjoints dont les extrémités se touchent sans être soudées. Illustrator remplit la forme de couleur sans broncher.",
      },
      {
        type: "p",
        text: "Dans LightBurn, si une boucle présente un écart même microscopique de 0,02 mm, elle est considérée comme un tracé ouvert. La machine découpe le contour mais s'arrête juste avant de joindre le début et la fin. Lorsque vous voulez sortir votre pièce finie, elle reste attachée à la plaque d'origine et se brise si vous tentez de forcer au cutter.",
      },
      {
        type: "h3",
        text: "3. Les lignes en double : surchauffe et départs de flamme",
      },
      {
        type: "p",
        text: "Lorsqu'un outil automatique vectorise deux aplats de couleur voisins, il crée presque systématiquement deux polygones indépendants juxtaposés. À la frontière commune entre ces deux formes, deux lignes vectorielles se retrouvent exactement superposées l'une sur l'autre.",
      },
      {
        type: "p",
        text: "La découpeuse laser va repasser une deuxième fois sur la même ligne déjà coupée. Le faisceau tire alors dans le vide, projetant des étincelles vers le plateau alvéolé, élargissant le trait de coupe et provoquant fréquemment des départs de flamme qui noircissent le dos de votre panneau.",
      },
      {
        type: "h3",
        text: "4. Les micro-poussières et artefacts de compression",
      },
      {
        type: "p",
        text: "Une image JPEG basse définition comporte toujours des micro-artefacts de compression. Lors de la vectorisation, ces pixels isolés sont traduits par des dizaines de minuscules cercles ou triangles de 0,05 mm de large, invisibles sans un zoom extrême.",
      },
      {
        type: "p",
        text: "Votre tête laser va perdre de précieuses minutes à zigzaguer d'un bout à l'autre de la table pour tirer des micro-impulsions inutiles dans le vide, usant la mécanique et allongeant le temps de production.",
      },
      {
        type: "h2",
        text: "La checklist pré-vol en 5 points pour les utilisateurs de LightBurn",
      },
      {
        type: "p",
        text: "Avant d'appuyer sur le bouton Démarrer de votre machine, vérifiez systématiquement ces 5 points essentiels :",
      },
      {
        type: "h3",
        text: "Contrôle 1 : Auditer le budget de nœuds",
      },
      {
        type: "p",
        text: "Un logo d'entreprise ou une enseigne découpée ne devrait jamais dépasser 300 à 1 000 nœuds au total. Dans LightBurn, sélectionnez votre visuel et cliquez sur l'outil Édition de nœuds (raccourci ~). Si le contour ressemble à un ruban continu de carrés bleus surchargés, le fichier doit impérativement être allégé.",
      },
      {
        type: "h3",
        text: "Contrôle 2 : Vérifier la fermeture hermétique des contours",
      },
      {
        type: "p",
        text: "Dans LightBurn, utilisez la commande Édition > Sélectionner les formes ouvertes. Si des éléments apparaissent en surbrillance, exécutez Édition > Joindre automatiquement les formes sélectionnées (Alt+J). Si certains tracés refusent de se fermer, une réparation vectorielle est indispensable.",
      },
      {
        type: "h3",
        text: "Contrôle 3 : Supprimer les doublons et lignes superposées",
      },
      {
        type: "p",
        text: "Lancez la fonction Édition > Supprimer les doublons (Alt+D) dans LightBurn pour effacer les lignes superposées parfaites. Pour les frontières communes entre deux pièces emboîtées, appliquez une union booléenne ou une fusion de contours pour ne conserver qu'une seule ligne de coupe partagée.",
      },
      {
        type: "h3",
        text: "Contrôle 4 : Vérifier l'épaisseur des ponts de matière et le kerf",
      },
      {
        type: "p",
        text: "Le faisceau laser n'est pas une ligne infiniment fine : il a une épaisseur physique (le kerf, typiquement entre 0,10 et 0,20 mm selon la focale de la lentille). Si deux lignes de coupe dans votre SVG ne sont séparées que de 0,15 mm, la matière entre les deux sera totalement pulvérisée. Conservez toujours un pontage de matière minimal de 1,0 mm sur le bois et le plastique.",
      },
      {
        type: "h3",
        text: "Contrôle 5 : Organiser les calques par ordre d'usinage logique",
      },
      {
        type: "p",
        text: "Structurez toujours votre SVG avec des codes couleurs stricts correspondant aux opérations : Gravure laser en premier (noir/bleu), découpes des détails intérieurs en second (rouge), et découpe du contour extérieur en dernier (vert). Découper le contour extérieur en premier ferait bouger la pièce découpée sur la grille, faussant l'alignement des gravures suivantes.",
      },
      {
        type: "h2",
        text: "Comment VectoFix sert d'établi de contrôle qualité pré-vol pour le laser",
      },
      {
        type: "p",
        text: "Plutôt que de découvrir les défauts d'un tracé après avoir gâché une plaque de bois noble à 30 euros, VectoFix intègre tous les outils nécessaires à la validation technique de vos fichiers :",
      },
      {
        type: "ul",
        items: [
          "Compteur de nœuds et indice de fidélité en temps réel : Vous voyez immédiatement le nombre exact de points d'ancrage générés en parallèle du pourcentage de précision géométrique.",
          "Mode d'optimisation « Léger » : Basculez en mode Léger pour générer des courbes tendues comportant jusqu'à 70% de nœuds en moins, idéales pour les trajectoires fluides et rapides sous LightBurn.",
          "Fusion géométrique automatique : Dès que vous effectuez une retouche locale au pinceau magique, VectoFix soude automatiquement les intersections et supprime les segments doublés sous-jacents.",
          "Contours fermés et étanches : Les tracés générés sont mathématiquement scellés, garantissant une importation sans aucun avertissement de tracé ouvert dans LightBurn ou RDWorks.",
        ],
      },
      {
        type: "h2",
        text: "Questions fréquentes sur la préparation vectorielle pour laser (FAQ)",
      },
      {
        type: "h3",
        text: "Quel est le nombre de nœuds recommandé pour un SVG dans LightBurn ?",
      },
      {
        type: "p",
        text: "Pour un lettrage ou un logo commercial classique, visez 2 à 4 nœuds par segment de courbe, soit entre 150 et 500 nœuds pour l'ensemble du fichier. Pour une silhouette complexe ou un mandala détaillé, un total de 800 à 1 500 nœuds reste très fluide. Au-delà de 4 000 nœuds, vous risquez de provoquer des ralentissements visibles de la tête de coupe.",
      },
      {
        type: "h3",
        text: "Pourquoi mon laser coupe-t-il bien en ligne droite mais brûle-t-il dans les virages ?",
      },
      {
        type: "p",
        text: "Ce phénomène provient d'une courbe surchargée de micro-nœuds. En ligne droite, la machine atteint sa vitesse de croisière nominale. Dans les virages denses, le contrôleur décélère pour calculer chaque point successif : le faisceau stagne trop longtemps au même endroit et carbonise le matériau.",
      },
      {
        type: "h3",
        text: "Peut-on tester VectoFix sur ses propres machines de découpe avant d'acheter ?",
      },
      {
        type: "p",
        text: "Oui. L'essai gratuit de VectoFix vous donne droit à 3 exports HD complets sans aucun filigrane. Vous pouvez charger le logo d'un client, corriger les tracés défaillants, exporter le fichier SVG et lancer une découpe test dans LightBurn sur votre propre machine avant d'envisager la licence définitive à 39 € à vie.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "Si votre SVG vient d'une image bitmap, commencez par notre [guide pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) ; et pour l'impression ou la découpe, voyez [pourquoi les imprimeurs demandent du vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel).",
      },
      {
        type: "p",
        text: "À lire aussi : [comment réparer une mauvaise vectorisation sans tout recommencer](/vectofix/blog/comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer) ; [ce qu'est la réparation vectorielle](/vectofix/blog/qu-est-ce-que-la-reparation-vectorielle-guide-vector-qa) ; [pourquoi un SVG vectorisé perd du détail](/vectofix/blog/pourquoi-votre-svg-vectorise-a-perdu-du-detail) ; [la checklist en 10 points avant la découpe laser](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser).",
      },
      {
        type: "p",
        text: "À lire aussi : [pourquoi trop de nœuds dans un SVG posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe).",
      },
      { type: "p", text: "Pour aller plus loin : pourquoi un trou qui paraît vide ne l'est pas toujours : [corriger des tracés SVG cassés ou incorrects](/vectofix/blog/corriger-les-traces-svg-casses-ou-incorrects)." },
    ],
  }),

  // =========================================================================
  // ARTICLE 3 (FR) - Qu'est-ce que la réparation vectorielle ? L'étape manquante
  // =========================================================================
  make({
    slug: "qu-est-ce-que-la-reparation-vectorielle-guide-vector-qa",
    title: "Qu'est-ce que la réparation vectorielle ? L'étape manquante entre tracé et production",
    metaTitle:
      "Qu'est-ce que la réparation vectorielle ? — VectoFix",
    description:
      "Découvrez la réparation vectorielle : le contrôle qualité qui identifie les dérives de vectorisation et restaure les tracés sans altérer le reste du SVG.",
    date: "2026-08-25",
    author: "Équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "En 1989, Adobe lançait Streamline, le premier logiciel grand public capable de convertir une image matricielle en tracé vectoriel. Durant les trois décennies et demie qui ont suivi — de CorelTRACE à l'outil Vectorisation de l'image d'Illustrator, en passant par Potrace sous Inkscape —, le modèle de fonctionnement de base n'a pratiquement jamais évolué.",
      },
      {
        type: "p",
        text: "Ce modèle traditionnel repose sur une boîte noire du « tout ou rien » : vous injectez une image matricielle, vous ajustez deux ou trois curseurs globaux, et vous espérez que le résultat soit exploitable. Si 95% de votre visuel est réussi mais que 5% est déformé, le logiciel ne vous offre que deux options insatisfaisantes : déplacer un curseur qui recalcule tout le fichier au risque d'abîmer ce qui fonctionnait, ou tout effacer pour redessiner à la main.",
      },
      {
        type: "p",
        text: "Ce piège binaire représente le principal goulet d'étranglement de la chaîne graphique moderne. La solution ne consiste pas à inventer un énième algorithme de tracé global. La solution réside dans l'émergence d'une nouvelle catégorie d'outils spécialisés : la réparation et le contrôle qualité vectoriel (Vector QA & Repair).",
      },
      {
        type: "h2",
        text: "Définition : en quoi la réparation vectorielle diffère-t-elle de la vectorisation classique ?",
      },
      {
        type: "p",
        text: "Pour saisir la différence, regardons comment fonctionne l'industrie mécanique. Lorsqu'une fraiseuse usine une pièce en aluminium, le service qualité ne jette pas la pièce à la poubelle si un perçage présente un décalage de 0,3 mm. L'artisan place la pièce sur un établi de retouche et rectifie chirurgicalement la cote défaillante.",
      },
      {
        type: "p",
        text: "Dans le monde du graphisme numérique, cet établi de retouche faisait cruellement défaut :",
      },
      {
        type: "ul",
        items: [
          "La vectorisation classique est un acte de génération globale : elle analyse simultanément une grille de millions de pixels et cherche à deviner un jeu d'équations mathématiques pour l'ensemble de l'image.",
          "La réparation vectorielle est un acte de contrôle qualité et de soin chirurgical : elle utilise le premier tracé vectoriel comme point de départ, mesure précisément les écarts géométriques par rapport à l'image source, et rétablit les zones défaillantes tout en verrouillant les contours réussis.",
        ],
      },
      {
        type: "p",
        text: "La règle fondamentale de cette nouvelle approche tient en une formule : Ne re-vectorisez pas. Réparez.",
      },
      {
        type: "h2",
        text: "Les trois piliers technologiques du contrôle qualité vectoriel (Vector QA)",
      },
      {
        type: "h3",
        text: "Pilier 1 : La mesure mathématique des écarts (le calcul du Delta)",
      },
      {
        type: "p",
        text: "Aucun être humain ne peut quantifier de manière fiable un décalage de 2 pixels en regardant des lignes noires sur un écran. Un véritable contrôle qualité exige des données objectives.",
      },
      {
        type: "p",
        text: "VectoFix effectue une rasterisation en mémoire vive du tracé SVG à la même résolution que l'image originale. Il compare ensuite les deux matrices pixel par pixel et calcule un indice de fidélité objectif (ex. 98,4%). L'opérateur dispose immédiatement d'une preuve chiffrée de la conformité de son fichier avant tout envoi en atelier de fabrication.",
      },
      {
        type: "h3",
        text: "Pilier 2 : La localisation spatiale des défauts (la carte thermique)",
      },
      {
        type: "p",
        text: "Plutôt que d'obliger le graphiste à parcourir son document à 1 200% de zoom pour débusquer les anomalies, le Vector QA cartographie visuellement la densité des erreurs sous forme d'une carte thermique interactive.",
      },
      {
        type: "p",
        text: "D'un simple coup d'œil, les contours décalés, les angles arrondis par erreur et les textes bouchés s'affichent en rouge vif. Vous savez exactement où intervenir sans hésitation.",
      },
      {
        type: "h3",
        text: "Pilier 3 : La retouche locale non destructive et la fusion géométrique",
      },
      {
        type: "p",
        text: "Une fois la zone dégradée identifiée, vous n'appliquez aucun filtre global. À l'aide d'un pinceau magique ou d'une sélection par IA embarquée (MobileSAM), vous isolez précisément la frontière du détail à corriger.",
      },
      {
        type: "p",
        text: "Le logiciel ré-échantillonne la zone à haute résolution, recalcule des courbes de Bézier optimisées et les greffe au SVG d'origine. Son moteur de fusion géométrique automatique élimine les tracés sous-jacents dupliqués, évitant toute surcharge XML et préservant un nombre de nœuds minimal.",
      },
      {
        type: "h2",
        text: "Le triptyque de production moderne : fluidifier la chaîne graphique",
      },
      {
        type: "p",
        text: "Dans les ateliers de découpe, les imprimeries et les studios de création exigeants, le flux de travail s'organise désormais autour de trois étapes claires et complémentaires :",
      },
      {
        type: "ul",
        items: [
          "Étape 1 : Création & Vectorisation rapide (VectorPop / Convertisseurs) — Générer une base vectorielle instantanée à partir d'un fichier client basse définition, d'un scan ou d'une photo.",
          "Étape 2 : Contrôle Qualité & Réparation chirurgicale (VectoFix) — Mesurer la fidélité, auditer le nombre de nœuds, réparer les micro-détails dégradés et certifier la conformité technique du fichier.",
          "Étape 3 : Fabrication physique (Illustrator / LightBurn / Wilcom / Roland) — Lancer l'usinage laser, la découpe vinyle, la broderie ou l'impression sans aucun rejet d'atelier.",
        ],
      },
      {
        type: "p",
        text: "Cette distinction nette élimine le risque d'envoyer en fabrication des fichiers comportant des défauts invisibles qui détruisent des matières premières coûteuses.",
      },
      {
        type: "h2",
        text: "Pourquoi le traitement 100% local en mémoire est indispensable pour les professionnels",
      },
      {
        type: "p",
        text: "Une grande partie des outils graphiques récents ont basculé sur des modèles cloud hébergés. Pour la vectorisation et le traitement de fichiers clients, le cloud présente deux inconvénients majeurs :",
      },
      {
        type: "ul",
        items: [
          "Confidentialité des créations et conformité aux accords de secret (NDA) : Les agences manipulent régulièrement des logos confidentiels, des packagings avant lancement ou des plans de pièces industrielles brevetées. Téléverser ces fichiers sur des serveurs distants crée un risque juridique important. VectoFix s'exécute à 100% en local sur votre PC Windows.",
          "Vitesse de calcul en mémoire vive : Les allers-retours sur le cloud imposent des temps de latence de plusieurs dizaines de secondes par manipulation. En travaillant directement en mémoire vive sans écriture de fichiers temporaires sur disque (+38% de rapidité), VectoFix offre une retouche au pinceau instantanée et sans à-coups.",
        ],
      },
      {
        type: "h2",
        text: "Questions fréquentes sur la réparation vectorielle (FAQ)",
      },
      {
        type: "h3",
        text: "La réparation vectorielle est-elle identique à la retouche manuelle des points d'ancrage dans Illustrator ?",
      },
      {
        type: "p",
        text: "Non. Dans Illustrator, retoucher un point d'ancrage implique de déplacer manuellement les poignées de tangence au jugé visuel. La réparation vectorielle dans VectoFix s'appuie sur la vérité mathématique du fichier d'origine : lorsque vous passez le pinceau sur une zone floue, le logiciel recalcule la trajectoire optimale directement à partir des pixels de l'image source.",
      },
      {
        type: "h3",
        text: "Peut-on réparer des fichiers SVG générés par d'autres logiciels dans VectoFix ?",
      },
      {
        type: "p",
        text: "Oui, mais sans modifier les tracés d'origine. Quand vous ouvrez un SVG, VectoFix le transforme en image, puis le vectorise à nouveau. Vous pouvez ensuite consulter la carte des écarts, reprendre les zones faibles au pinceau et exporter un nouveau SVG. Les nœuds, les calques et les noms d'objets d'origine ne sont pas conservés. On ne peut pas charger une image source et un SVG existant ensemble : si vous avez encore l'image d'origine, partez d'elle, le résultat sera plus fidèle.",
      },
      {
        type: "h3",
        text: "Comment l'IA MobileSAM fonctionne-t-elle sans connexion Internet ?",
      },
      {
        type: "p",
        text: "Contrairement aux IA génératives cloud qui inventent des éléments à partir de données en ligne, VectoFix embarque localement une version allégée et hautement optimisée de MobileSAM (Segment Anything). Ce modèle fonctionne directement sur le processeur (CPU) de votre ordinateur et segmente les formes géométriques en 35 millisecondes, sans jamais envoyer le moindre octet sur le réseau.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "Pour l'étape de vectorisation qui précède la réparation, lisez notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet).",
      },
      {
        type: "p",
        text: "À lire aussi : [ce qu'est VectoFix et ce qu'il répare](/vectofix/blog/presentation-vectofix) ; [comment réparer une mauvaise vectorisation sans tout recommencer](/vectofix/blog/comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer) ; [comment préparer un SVG pour la découpe laser](/vectofix/blog/comment-preparer-un-svg-pour-la-decoupe-laser-lightburn).",
      },
      { type: "p", text: "À lire aussi : [comment contrôler un SVG avant production](/vectofix/blog/comment-controler-un-svg-avant-production), où nous testons quatre contrôles face à dix défauts." },
    ],
  }),
  make({
    slug: "how-to-fix-an-svg-after-automatic-vectorization",
    title: "How to Fix an SVG After Automatic Vectorization: A Practical Checklist",
    metaTitle:
      "Fix an SVG After Auto Vectorization — VectoFix",
    description:
      "Your auto tracer produced an imperfect SVG. Learn practical checklist steps to diagnose drift, simplify curves, and repair only damaged vector areas.",
    date: "2026-10-07",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "To fix an SVG after automatic vectorization, first locate the damaged zones by comparing the SVG with your original image, then repair those zones locally instead of changing the settings for the whole image. Global settings rarely fix a local problem, which is why most people end up redoing the trace several times.",
      },
      {
        type: "p",
        text: "The converter finished, the file opens, and most of it looks fine. Then you zoom in: a thin letter has merged with its neighbour, a small counter is filled in, an edge is jagged. This article gives you a practical order of work, from checking the problem to choosing the right remedy. It builds on [how to fix a bad vectorization without starting over](/vectofix/blog/how-to-fix-a-bad-vectorization-without-starting-over), and focuses on the moment right after the conversion.",
      },
      { type: "h2", text: "How do you find out what the converter got wrong?" },
      {
        type: "p",
        text: "Put the original and the SVG at the same size, zoom to 300 percent or more, and compare them area by area. Flicking between the two is more reliable than looking at them side by side, because differences jump out when the image swaps in the same place.",
      },
      {
        type: "ul",
        items: [
          "Thin strokes and small text: do they still have their gaps and counters?",
          "Sharp corners: are they still sharp, or rounded off?",
          "Gradients and shadows: has a smooth transition become visible bands?",
          "Edges between two colours: are they clean, or ragged and doubled?",
          "Isolated dots: have small clean details disappeared, or has dust from the source appeared?",
        ],
      },
      {
        type: "p",
        text: "Most tools do not measure the difference for you, because they never compare their output to the source. VectoFix does: it re-renders the SVG, compares it with your image and shows the gaps as a damage map in red, so you can see where to work instead of hunting by eye.",
      },
      { type: "h2", text: "Why is changing the global settings usually not enough?" },
      {
        type: "p",
        text: "Settings such as the colour count, the speckle filter or the corner threshold apply to the whole image, while a defect is almost always local. Raising precision to rescue one thin letter makes every other part heavier. Lowering it to clean one noisy area flattens the details you wanted to keep. You end up searching for a compromise that satisfies no part of the image. We explain the mechanism in [why one slider cannot fix a whole trace](/vectofix/blog/one-slider-cant-fix-a-whole-image).",
      },
      {
        type: "p",
        text: "Global settings are still the right tool in one case: when the whole image is wrong in the same way, for example the colour count is far too low for a detailed illustration. Fix that first with a different preset, then look at what remains.",
      },
      { type: "h2", text: "Should you simplify the paths or re-trace the zone?" },
      {
        type: "p",
        text: "The two remedies solve different problems. Simplifying paths, as described in [Inkscape’s tracing tutorial](https://inkscape.org/doc/tutorials/tracing/tutorial-tracing.html), reduces the number of nodes and smooths curves, but it moves the outline away from the original. Re-tracing the damaged zone at a finer scale restores detail, but adds nodes.",
      },
      {
        type: "p",
        text: "The measurements behind VectoFix make the trade-off concrete. Re-tracing a damaged zone recovered about 70 percent of the gap in the measured tests, while cleaning pixels recovered between minus 1 and plus 12 percent. A post-processing simplification pass lost 12 to 33 percent of fidelity to save 23 to 42 percent of the nodes in all six contexts tested. Those figures come from the tool’s own tests on three images, so treat them as an indication, not a law, but they explain why the tool re-traces instead of simplifying.",
      },
      { type: "h2", text: "How do you repair only the damaged zones?" },
      {
        type: "p",
        text: "The method is the same in any tool: select the damaged area, re-trace it at a higher resolution than the rest, and merge the result back. Doing it by hand in a vector editor means redrawing paths. In VectoFix the gesture is one movement: you paint over what is damaged and the zone is re-traced by itself, in about half a second to a second.",
      },
      {
        type: "ul",
        items: [
          "Open the image. It is vectorized immediately, then compared with the original in one to six seconds depending on its size.",
          "Switch to the Damage view and note the bright red spots.",
          "Go back to the Result view and paint over them. Painting a little wide is safe: re-tracing a zone never makes it less faithful, only more detailed.",
          "Check the status line, which reports the gap before and after for the zone, for example from 34.4 to 12.5.",
          "Undo any stroke that did not help, then export the SVG.",
        ],
      },
      {
        type: "p",
        text: "Several small strokes are faster and more effective than one very large one, because the re-tracing scale shrinks as the zone grows. You can also let the tool detect damaged zones and repair them all at once. Everything runs locally on your computer. The [introduction to VectoFix](/vectofix/blog/introducing-vectofix) describes the full workflow.",
      },
      { type: "h2", text: "What should you check before exporting the SVG?" },
      {
        type: "p",
        text: "Look at the node count next to the fidelity score. Re-tracing makes a zone more faithful and heavier at the same time, and the number of nodes decides whether the file will stay comfortable to reopen in Illustrator, Figma or Inkscape. On a 900 px logo, seven brush strokes took the trace from about 49,000 to about 87,600 anchor points in the tool’s measurements, which is why it shows both numbers on the same line.",
      },
      {
        type: "p",
        text: "If the file is going to a cutting machine, also read [how to check and prepare an SVG for laser cutting](/vectofix/blog/how-to-check-and-prepare-svg-for-laser-cutting-lightburn). And if your source image is the real problem, our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) explains how to prepare it before tracing.",
      },
      { type: "h2", text: "Conclusion: diagnose, then repair locally" },
      {
        type: "p",
        text: "Find where the trace went wrong, decide whether the problem is global or local, and repair local problems locally. You can try VectoFix with 3 full-resolution HD exports before deciding, and Pro is a one-time purchase of €39. If you want to see where your own SVG lost detail, open it in [VectoFix](/vectofix/en) and look at the damage map.",
      },
      { type: "p", text: "Going further: [how to fix jagged edges after image vectorization](/vectofix/blog/how-to-fix-jagged-edges-after-image-vectorization), with measurements of the effect of the source and the settings." },
      {
        type: "p",
        text: "To repair only the damaged zone without redoing everything, read [how to repair a vector trace without re-tracing the entire image](/vectofix/blog/how-to-repair-a-vector-trace-without-re-tracing-the-entire-image).",
      },
      { type: "p", text: "Going further: open paths, filled holes and stacked shapes: [How to fix broken or incorrect SVG paths](/vectofix/blog/how-to-fix-broken-or-incorrect-svg-paths)." },
      { type: "p", text: "Related reading: [why does my SVG have too many nodes?](/vectofix/blog/why-does-my-svg-have-too-many-nodes), with measurements on the source image and the settings." },
    ],
    faq: [
      {
        q: "Why does my SVG look different from the original image?",
        a: "Vectorization simplifies: it groups pixels into colour zones and fits curves to their edges, and that always loses something. Thin strokes, small counters and gradients are the usual casualties.",
      },
      {
        q: "Can I fix an SVG without redrawing it by hand?",
        a: "Yes. Re-tracing only the damaged zones restores detail without redrawing the paths. A tool that measures the gap against the source shows you which zones need it.",
      },
      {
        q: "Is it better to simplify paths or re-trace?",
        a: "Simplifying reduces nodes but moves the outline away from the original, while re-tracing restores detail but adds nodes. Choose according to whether file weight or fidelity matters more for your use.",
      },
      {
        q: "Does VectoFix upload my images?",
        a: "No. It runs on your computer and processes everything locally.",
      },
      {
        q: "How many free exports do I get in VectoFix?",
        a: "The first 3 SVG exports are in full HD resolution. After that, exports continue at a reduced resolution with rounded coordinates and a watermark, until you buy a Pro licence.",
      },
    ],
  }),
  make({
    slug: "why-png-to-svg-conversion-doesnt-look-like-the-original",
    title: "Why Your PNG to SVG Conversion Doesn't Look Like the Original",
    metaTitle:
      "Why PNG to SVG Doesn't Match Original — VectoFix",
    description:
      "A PNG to SVG trace never matches pixels 100%. Discover the 5 main causes of vector drift, which errors can be repaired, and how to recover fidelity.",
    date: "2026-10-07",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "A PNG to SVG conversion rarely looks identical to the original because converting is not copying: the software has to turn a grid of coloured pixels into shapes and curves, and every step of that translation simplifies something. Most differences come from five causes, and some of them you can fix.",
      },
      {
        type: "p",
        text: "You expected the SVG to be the PNG, only sharper. Instead the colours shifted, a thin line vanished or the edges look slightly wrong. This is normal, and it is not a sign that you did something wrong. This guide explains where the drift comes from and what to do about it. For the general method, see our [guide to converting a PNG logo to SVG](/blog/how-to-convert-a-png-logo-to-svg), and for the first diagnosis, [why a vectorized SVG loses detail](/vectofix/blog/why-your-vectorized-svg-lost-detail).",
      },
      { type: "h2", text: "Why can a PNG never be copied exactly into an SVG?" },
      {
        type: "p",
        text: "A PNG stores every pixel. An SVG stores no pixels: it stores mathematical shapes, with a fill colour and an outline made of curves. To go from one to the other, a tracing algorithm groups similar pixels into zones, follows their boundaries and fits curves to them within a tolerance. The result is an approximation by design, and the tolerance decides how close it gets.",
      },
      {
        type: "p",
        text: "Tutorials for [converting a PNG to SVG with Inkscape](https://logosbynick.com/inkscape-convert-png-to-svg/) say the same thing in practice: the quality of the input matters, and complex or very small images give poor results. That is the algorithm working as designed, not a bug.",
      },
      { type: "h2", text: "What are the five most common causes of drift?" },
      {
        type: "ul",
        items: [
          "Colour reduction. The tracer merges similar shades into a limited palette. Subtle gradients become flat zones or visible bands, and a colour can shift slightly to the nearest palette entry.",
          "Smoothing of edges. Curves are fitted through the pixel boundary, so jagged edges become smooth, and tiny irregularities that were part of the design disappear.",
          "Loss of small features. Details smaller than the tolerance are treated as noise. Thin strokes, small counters in letters and fine dots are the usual victims.",
          "Rounded corners. A fitting algorithm can read a sharp corner as a curve, so it softens points that should stay crisp.",
          "A low-resolution source. If the PNG is small or compressed, the pixels already contain artefacts, and the tracer faithfully traces the dust and blur.",
        ],
      },
      { type: "h2", text: "Which of these can you fix, and how?" },
      {
        type: "p",
        text: "Start with the source. A larger, cleaner PNG with fewer compression artefacts always traces better. Then match the preset to the image: flat colours for logos, a detailed mode for photos and gradients, black and white for line art. Raising the colour count helps gradients but makes the file heavier.",
      },
      {
        type: "p",
        text: "What global settings cannot fix is a local defect, such as a single thin letter that merged or a small counter that filled in. Raising the precision for that one spot degrades the rest of the file. Repairing only the damaged zone is the clean answer, and we describe the method in [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization).",
      },
      { type: "h2", text: "How do you measure the drift instead of guessing?" },
      {
        type: "p",
        text: "Compare the SVG and the PNG at the same zoom and flick between them. Or use a tool that does the comparison for you. VectoFix re-renders the SVG, compares it with your PNG and gives a fidelity score out of 100 with a red map of the gaps. Some images, such as painted renderings, gradients everywhere and photos, degrade uniformly, and the whole map turns red. That is not a fault of the tool: those images are simply a poor match for vectorization, and a raster format may suit them better. Our article on [SVG versus PNG](/blog/svg-vs-png-when-to-use-which) helps you decide.",
      },
      { type: "h2", text: "When should you accept the difference?" },
      {
        type: "p",
        text: "If the SVG will be printed large, cut, embroidered or scaled, a small colour shift matters less than clean, scalable outlines, and the trade is worth it. If exact colour or photographic detail is the point, keep the PNG, or use the SVG only for the parts that are real shapes. Printers have their own reasons for preferring vectors, explained in [why printers ask for vector files](/blog/why-printers-ask-for-vector-files).",
      },
      { type: "h2", text: "Conclusion: expect an approximation, then improve it where it counts" },
      {
        type: "p",
        text: "A converted SVG is an approximation, so judge it by the zones that matter for your use. Improve the source, pick the right preset, and repair what is still wrong locally. [VectoFix](/vectofix/en) shows the damage map and lets you paint over the problem, with 3 full-resolution HD exports to try and a Pro licence at a one-time €39.",
      },
      {
        type: "p",
        text: "Related reading: if your source is a small logo from an email or a screenshot, see [how to vectorize a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)."
      },
      { type: "p", text: "On the same subject: [why logo vectorization often produces bad results](/vectofix/blog/why-logo-vectorization-often-produces-bad-results), with measurements on letters and colours." },
    ],
    faq: [
      {
        q: "Why are the colours different in my SVG?",
        a: "The tracer reduces the number of colours and merges similar shades. Raising the colour count brings you closer to the original, at the cost of a heavier file.",
      },
      {
        q: "Why did a thin line disappear?",
        a: "Details smaller than the tracing tolerance are treated as noise and removed. Painting over the area to re-trace it at a finer scale, or using a higher-resolution source, brings it back.",
      },
      {
        q: "Can an SVG be pixel-identical to a PNG?",
        a: "Not in general. An SVG describes shapes, not pixels, so it approximates the PNG. It can look the same at normal size and still differ when you zoom in.",
      },
      {
        q: "Is the problem my PNG or the converter?",
        a: "Often both. A small, compressed or noisy PNG limits any converter, and global settings limit how well a converter can adapt to different zones of one image.",
      },
      {
        q: "Does VectoFix change my original file?",
        a: "No. It reads your image, produces a separate SVG and processes everything locally on your computer.",
      },
    ],
  }),
  make({
    slug: "why-too-many-svg-nodes-are-a-problem-for-cutting-machines",
    title: "Why Too Many SVG Nodes Are a Problem for Cutting Machines",
    metaTitle:
      "Why Too Many SVG Nodes Hurt Cutting — VectoFix",
    description:
      "Bloated node counts stall laser and vinyl cutters. Discover why traced SVGs create excess nodes, how to inspect density, and how to reduce them safely.",
    date: "2026-10-07",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Too many nodes in an SVG make cutting machines work harder, because the controller has to follow every tiny segment: the result can be slow software, stuttering cuts and rough edges. The fix is to keep only the nodes the shape needs, and to check the count before the file goes to the machine.",
      },
      {
        type: "p",
        text: "A traced logo can look simple on screen and still hide a huge number of anchor points. A laser, a vinyl cutter or a CNC does not care how simple it looks, it cares how many instructions it gets. This article explains what a node is, why the count matters, how to check it, and how to reduce it without ruining the shape. If you work with a laser, our guide to [preparing an SVG for LightBurn](/vectofix/blog/how-to-check-and-prepare-svg-for-laser-cutting-lightburn) covers the rest of the checklist.",
      },
      { type: "h2", text: "What is a node, and why does a traced SVG have so many?" },
      {
        type: "p",
        text: "A node, or anchor point, is a point on a path where the outline can change direction. A clean hand-drawn circle needs four. An automatic trace follows the pixel boundary and fits curves to it, so a rough source produces many small segments. A trace can reach tens of thousands of nodes for a single logo, and every refinement of the trace adds more.",
      },
      {
        type: "p",
        text: "In VectoFix’s own measurements, on a 900 px logo, seven brush strokes of local re-tracing moved the trace from about 49,000 to about 87,600 anchor points. That is the price of fidelity: a more faithful outline is a heavier one, and a node count that is fine for screen display can be a problem for a machine.",
      },
      { type: "h2", text: "How do too many nodes affect a laser, a vinyl cutter or a CNC?" },
      {
        type: "p",
        text: "Cutting software converts curves into movement instructions, and the machine executes them one after another. A very high node count means a very large number of tiny moves.",
      },
      {
        type: "ul",
        items: [
          "Slow software: the editing program lags as the file grows heavier, a complaint that is common on laser software forums",
          "Stuttering motion: the head slows down and speeds up on tiny segments instead of gliding along a curve",
          "Rough edges: curves rendered as thousands of short straight lines can show faceting, and cuts or burns can look uneven",
          "Long jobs: more instructions to read and plan before the machine even starts",
        ],
      },
      {
        type: "p",
        text: "Reports of machines stuttering or losing their position on heavy imported files are common in laser and CNC communities, for example in [this LightBurn forum thread on too many nodes](https://forum.lightburnsoftware.com/t/too-many-nodes/191055). Results vary by machine and controller, so treat a very high count as a risk to check, not as a guaranteed failure.",
      },
      { type: "h2", text: "How do you check the node count of your SVG?" },
      {
        type: "p",
        text: "Most vector editors display the number of nodes of a selected path, and many cutting programs show it too. Select the whole artwork and read the count. As a rule of thumb, compare a simple shape against its count: a plain logo with a few hundred nodes is comfortable, while one with tens of thousands deserves a closer look.",
      },
      {
        type: "p",
        text: "VectoFix shows the node count next to the fidelity score permanently, because the two pull in opposite directions. Before exporting, look at both, and decide which one matters more for the machine you are feeding.",
      },
      { type: "h2", text: "How do you reduce the node count without wrecking the shape?" },
      {
        type: "ul",
        items: [
          "Trace with the right preset. Flat colours for logos and fewer colours produce far fewer nodes than a detailed mode designed for photos.",
          "Raise the speckle filter on a noisy source, so dust is not traced into thousands of useless tiny shapes.",
          "Repair only the zones that are damaged instead of raising precision for the whole image. In VectoFix, undoing the least useful brush strokes brings the node count back down.",
          "Use your cutting software’s own tools. LightBurn’s [Optimize Selected Shapes](https://docs.lightburnsoftware.com/1.7/Reference/OptimizeSelectedShapes/) can fit sections to lines or arcs and reduce nodes, and the same documentation suggests keeping the optimized shape as an SVG.",
          "Be careful with blind simplification. In VectoFix’s tests, a post-processing simplification lost 12 to 33 percent of fidelity to save 23 to 42 percent of the nodes, so look at the result after every pass.",
        ],
      },
      { type: "h2", text: "When is a high node count acceptable?" },
      {
        type: "p",
        text: "For an image that is only displayed on screen, or an artwork with real detail such as a portrait or a complex illustration, a higher count can be the honest cost of fidelity. For anything that goes to a cutter or an embroidery machine, aim for the lowest count that still respects the shape. Test on a scrap piece when the job is expensive. Node count is only one of the defects that show up on the material: see [why a bad SVG can cause problems in laser cutting](/vectofix/blog/why-a-bad-svg-can-cause-problems-in-laser-cutting).",
      },
      { type: "h2", text: "Conclusion: count before you cut" },
      {
        type: "p",
        text: "A node count is the first thing worth checking in a traced file. Keep what the shape needs, remove what it does not, and look at the fidelity while you do it. [VectoFix](/vectofix/en) shows both numbers on one line, repairs only the zones that need it, and gives you 3 full-resolution HD exports to try before a one-time €39 Pro licence. For the broader idea of controlling an SVG before production, read [what vector repair is](/vectofix/blog/what-is-vector-repair-guide-to-vector-qa).",
      },
      { type: "p", text: "Related reading: [the 10-point checklist before laser cutting](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter)." },
      {
        type: "p",
        text: "Related reading: many of the extra nodes come from tiny stray shapes. See [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg).",
      },
      {
        type: "p",
        text: "Related reading: [SVG for Cricut, common vectorization problems and their fixes](/vectofix/blog/svg-for-cricut-common-vectorization-problems).",
      },
      {
        type: "p",
        text: "Related reading: where node reduction fits among the other cleanup steps for a vinyl cutter, in [how to clean up an SVG vector before vinyl cutting](/vectofix/blog/how-to-clean-up-a-vector-before-vinyl-cutting).",
      },
      { type: "p", text: "Related reading: a compressed JPG can multiply nodes by more than twenty, as our measurements on [jagged edges after vectorization](/vectofix/blog/how-to-fix-jagged-edges-after-image-vectorization) show." },
      {
        type: "p",
        text: "Embroidery raises a related problem, shapes too fine for a thread: see [preparing an SVG for embroidery](/vectofix/blog/preparing-an-svg-for-embroidery-avoiding-micro-shapes)."
      },
      { type: "p", text: "Related reading: [why does my SVG have too many nodes?](/vectofix/blog/why-does-my-svg-have-too-many-nodes), with measurements on the source image and the settings." },
      { type: "p", text: "Related reading: [how to reduce SVG nodes without losing important details](/vectofix/blog/how-to-reduce-svg-nodes-without-losing-important-details), with measurements on simplification." },
    ],
    faq: [
      {
        q: "How many nodes is too many for a laser cutter?",
        a: "There is no universal figure, because it depends on the software, the controller and the shape. As a practical rule, a simple logo with tens of thousands of nodes is worth simplifying or testing on scrap first.",
      },
      {
        q: "Why does my traced SVG have so many nodes?",
        a: "An automatic trace follows the pixel boundary and fits many small curves to it. A noisy or low-resolution source, a detailed preset and repeated refinement all add nodes.",
      },
      {
        q: "Does reducing nodes change the shape?",
        a: "It can. Removing nodes moves the outline away from the original, so check the result after each pass, and stop as soon as a visible detail changes.",
      },
      {
        q: "Does VectoFix reduce nodes automatically?",
        a: "No. It displays the count so you can keep it under control, lets you undo brush strokes that add weight, and offers settings such as the colour count and speckle filter. Its own tests found that blind post-simplification costs too much fidelity.",
      },
      {
        q: "Can I check the node count in LightBurn?",
        a: "LightBurn offers Optimize Selected Shapes in its Edit menu to simplify selected shapes, as described in its documentation.",
      },
    ],
  }),
  make({
    slug: "why-a-bad-svg-can-cause-problems-in-laser-cutting",
    title: "Why a Bad SVG Can Cause Problems in Laser Cutting",
    metaTitle:
      "Why a Bad SVG Causes Laser Cutting Problems — VectoFix",
    description:
      "Open paths, duplicates, too many nodes, stray shapes: what each SVG defect causes on the machine, and how to spot it before you run the job.",
    image: { src: "/images/blog/vectofix-mauvais-svg-decoupe-laser-en.jpg", alt: "Table of SVG defects and their effect on a laser: open path leaves a gap, duplicate shapes cut the same line twice, too many nodes slow the software and can cause stuttering, stray shapes leave unwanted marks, wrong scale gives a part of the wrong size" },
    date: "2026-10-20",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "A bad SVG causes laser problems because the machine does exactly what the file says. Open paths leave gaps in cuts, duplicate shapes cut twice, too many nodes slow or stutter the motion, and stray shapes burn marks where you did not want them. Most of these are visible in the file before you press start.",
      },
      {
        type: "p",
        text: "Laser cutters and engravers do not interpret your intention, they follow paths. A defect that looks harmless on screen becomes a real mark on the material. This article links each defect to its effect and to a way of checking for it. You can instantly test your file using our free [SVG node counter and path audit tool](/vectofix/audit-svg), or follow our complete guide on [cleaning and preparing SVGs for laser cutting](/vectofix/decoupe-laser-cricut). For the full pre-flight checklist, read [how to check and prepare an SVG for laser cutting](/vectofix/blog/how-to-check-and-prepare-svg-for-laser-cutting-lightburn).",
      },
      { type: "h2", text: "What happens with open paths?" },
      {
        type: "p",
        text: "A path that does not close leaves a gap. For an engraving fill, the fill may not behave as expected; for a cut, the piece may stay attached to the sheet at the gap. Cutting software such as [LightBurn](https://docs.lightburnsoftware.com) can warn about open shapes, but only if you look. To repair it, join the two end points in your vector editor, then check again that the shape is closed.",
      },
      { type: "h2", text: "What happens with duplicate or overlapping shapes?" },
      {
        type: "p",
        text: "Two identical shapes stacked on top of each other mean the laser traces the same line twice. The result is a deeper or burnt cut, more charring, more time. Duplicates often come from tracing and merging, and are invisible on screen because they sit exactly on each other.",
      },
      { type: "h2", text: "What happens with too many nodes?" },
      {
        type: "p",
        text: "Each node and segment becomes motion instructions. Heavy files can make software slow, and users report stuttering or rough cuts with very dense paths, as in this [LightBurn forum thread on too many nodes](https://forum.lightburnsoftware.com/t/too-many-nodes/191055). Behaviour depends on machine and controller, so treat a very high count as a risk to check. We discuss it in [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines).",
      },
      { type: "h2", text: "What happens with stray shapes and artefacts?" },
      {
        type: "p",
        text: "Specks and micro-shapes become small marks, small cuts or time-consuming extra moves. On a clean cut they ruin the finish, and they are easy to overlook at normal zoom.",
      },
      { type: "h2", text: "What happens with wrong sizes and scales?" },
      {
        type: "p",
        text: "An SVG imported at the wrong scale produces a part that is too big or too small. Always confirm dimensions in your cutting software and check a measurement on the first piece.",
      },
      { type: "h2", text: "How do you check before cutting?" },
      {
        type: "ul",
        items: [
          "Zoom in on corners, joins and small details",
          "Fill shapes with a bright colour to expose gaps, overlaps and specks",
          "Read the node count and compare it with how complex the shape is",
          "Look for duplicates by selecting and nudging shapes, or by using your software's checks",
          "Do a test cut on scrap, especially for an expensive material",
        ],
      },
      { type: "h2", text: "Conclusion: the machine believes the file" },
      {
        type: "p",
        text: "Everything wrong in the file will end up on the material. Check structure, weight and scale before you start. [VectoFix](/vectofix/en) helps with the trace quality side, showing fidelity and node count and repairing damaged zones, with 3 full-resolution exports to try; Pro is a one-time €39.",
      },
      { type: "p", text: "Related reading: [the 10-point checklist before laser cutting](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter)." },
      {
        type: "p",
        text: "Cutting with a blade rather than a laser? See [common vectorization problems in an SVG for Cricut](/vectofix/blog/svg-for-cricut-common-vectorization-problems).",
      },
    ],
    faq: [
      {
        q: "Why does my laser cut the same line twice?",
        a: "Probably duplicate shapes stacked on each other in the file.",
      },
      {
        q: "Why is my laser cut not closed?",
        a: "The path is probably open; join its end points in an editor.",
      },
      {
        q: "Can too many nodes cause stuttering?",
        a: "It can on some machines and controllers; users report it, so check the count.",
      },
      {
        q: "Should I test on scrap?",
        a: "Yes, especially for costly material or complex files.",
      },
      {
        q: "Does VectoFix check cutting files?",
        a: "It shows trace fidelity and node count and repairs damaged zones; structural checks remain a job for your editor and cutting software.",
      },
    ],
  }),
  make({
    slug: "corriger-un-svg-apres-vectorisation-automatique",
    title: "Comment corriger un SVG après une vectorisation automatique : la checklist pratique",
    metaTitle:
      "Corriger un SVG après vectorisation — VectoFix",
    description:
      "Votre tracé SVG comporte des imperfections ? Suivez cette checklist pratique pour isoler les dérives, simplifier les nœuds et retoucher les zones abîmées.",
    date: "2026-10-07",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Pour corriger un SVG après une vectorisation automatique, repérez d'abord les zones abîmées en comparant le SVG à votre image d'origine, puis réparez ces zones localement au lieu de changer les réglages de toute l'image. Les réglages globaux corrigent rarement un défaut local, ce qui explique pourquoi la plupart des gens refont le tracé plusieurs fois.",
      },
      {
        type: "p",
        text: "Le convertisseur a fini, le fichier s'ouvre et l'ensemble paraît correct. Puis vous zoomez : une lettre fine a fusionné avec sa voisine, une contreforme est bouchée, un bord est dentelé. Cet article vous donne un ordre de travail pratique, du constat jusqu'au bon remède. Il prolonge [comment réparer une mauvaise vectorisation sans tout recommencer](/vectofix/blog/comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer) et se concentre sur l'instant qui suit la conversion.",
      },
      { type: "h2", text: "Comment repérer ce que le convertisseur a raté ?" },
      {
        type: "p",
        text: "Placez l'original et le SVG à la même taille, zoomez à 300 % ou plus et comparez zone par zone. Alterner entre les deux est plus fiable que de les regarder côte à côte, parce que les différences sautent aux yeux quand l'image change au même endroit.",
      },
      {
        type: "ul",
        items: [
          "Traits fins et petits textes : ont-ils conservé leurs espaces et leurs contreformes ?",
          "Angles vifs : sont-ils restés vifs ou arrondis ?",
          "Dégradés et ombres : une transition douce est-elle devenue des bandes visibles ?",
          "Bords entre deux couleurs : sont-ils nets, ou irréguliers et dédoublés ?",
          "Points isolés : de petits détails propres ont-ils disparu, ou de la poussière de la source est-elle apparue ?",
        ],
      },
      {
        type: "p",
        text: "La plupart des outils ne mesurent pas l'écart à votre place, parce qu'ils ne comparent jamais leur résultat à la source. VectoFix le fait : il réaffiche le SVG, le compare à votre image et montre les écarts sur une carte des dégâts en rouge, pour que vous voyiez où intervenir au lieu de chercher à l'œil.",
      },
      { type: "h2", text: "Pourquoi changer les réglages globaux ne suffit-il généralement pas ?" },
      {
        type: "p",
        text: "Des réglages comme le nombre de couleurs, le filtre de parasites ou le seuil d'angle s'appliquent à toute l'image, alors qu'un défaut est presque toujours local. Monter la précision pour sauver une lettre fine alourdit toutes les autres zones. La baisser pour nettoyer une zone bruitée écrase les détails que vous vouliez garder. Vous cherchez alors un compromis qui ne satisfait aucune partie de l'image. Nous expliquons le mécanisme dans [pourquoi un seul curseur ne peut pas tout réparer](/vectofix/blog/un-seul-curseur-ne-peut-pas-tout-reparer).",
      },
      {
        type: "p",
        text: "Les réglages globaux restent le bon outil dans un cas : quand toute l'image est fausse de la même façon, par exemple un nombre de couleurs bien trop bas pour une illustration détaillée. Corrigez-le d'abord avec un autre préréglage, puis regardez ce qui reste.",
      },
      { type: "h2", text: "Faut-il simplifier les tracés ou retracer la zone ?" },
      {
        type: "p",
        text: "Les deux remèdes règlent des problèmes différents. Simplifier les tracés, comme dans l'approche décrite par le [tutoriel de vectorisation d'Inkscape](https://inkscape.org/doc/tutorials/tracing/tutorial-tracing.html), réduit le nombre de nœuds et lisse les courbes, mais éloigne le contour de l'original. Retracer la zone abîmée à une échelle plus fine restitue le détail, mais ajoute des nœuds.",
      },
      {
        type: "p",
        text: "Les mesures derrière VectoFix rendent ce compromis concret. Retracer une zone abîmée a récupéré environ 70 % de l'écart dans les tests mesurés, alors que nettoyer les pixels récupérait entre moins 1 et plus 12 %. Une simplification en post-traitement a perdu de 12 à 33 % de fidélité pour économiser de 23 à 42 % des nœuds dans les six contextes testés. Ces chiffres viennent des tests de l'outil sur trois images : prenez-les comme une indication, pas comme une loi, mais ils expliquent pourquoi l'outil retrace au lieu de simplifier.",
      },
      { type: "h2", text: "Comment réparer uniquement les zones abîmées ?" },
      {
        type: "p",
        text: "La méthode est la même dans tout outil : sélectionner la zone abîmée, la retracer à une résolution plus élevée que le reste et fusionner le résultat. À la main dans un éditeur vectoriel, cela veut dire redessiner des tracés. Dans VectoFix, le geste tient en un mouvement : vous peignez sur ce qui est abîmé et la zone se retrace toute seule, en une demi-seconde à une seconde.",
      },
      {
        type: "ul",
        items: [
          "Ouvrez l'image. Elle est vectorisée immédiatement, puis comparée à l'original en une à six secondes selon sa taille.",
          "Passez en vue Dégâts et repérez les taches rouge vif.",
          "Revenez en vue Résultat et peignez dessus. Peindre un peu large est sans danger : retracer une zone ne la rend jamais moins fidèle, seulement plus détaillée.",
          "Lisez le bandeau du bas, qui indique l'écart avant et après pour la zone, par exemple de 34,4 à 12,5.",
          "Annulez tout coup de pinceau qui n'a pas aidé, puis exportez le SVG.",
        ],
      },
      {
        type: "p",
        text: "Plusieurs petits coups de pinceau sont plus rapides et plus efficaces qu'un seul très grand, car l'échelle du retracé diminue quand la zone grandit. Vous pouvez aussi laisser l'outil détecter les zones abîmées et toutes les réparer d'un coup. Tout se passe en local sur votre ordinateur. La [présentation de VectoFix](/vectofix/blog/presentation-vectofix) décrit le flux de travail complet.",
      },
      { type: "h2", text: "Que vérifier avant d'exporter le SVG ?" },
      {
        type: "p",
        text: "Regardez le nombre de nœuds à côté du score de fidélité. Retracer rend une zone plus fidèle et plus lourde en même temps, et le nombre de nœuds décide si le fichier restera confortable à rouvrir dans Illustrator, Figma ou Inkscape. Sur un logo de 900 px, sept coups de pinceau ont fait passer le tracé d'environ 49 000 à environ 87 600 points d'ancrage dans les mesures de l'outil, ce qui explique pourquoi il affiche les deux chiffres sur la même ligne.",
      },
      {
        type: "p",
        text: "Si le fichier part vers une machine de découpe, lisez aussi [comment contrôler et préparer un SVG pour la découpe laser](/vectofix/blog/comment-preparer-un-svg-pour-la-decoupe-laser-lightburn). Et si c'est votre image source le vrai problème, notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) explique comment la préparer avant de la tracer.",
      },
      { type: "h2", text: "Conclusion : diagnostiquer, puis réparer localement" },
      {
        type: "p",
        text: "Trouvez où le tracé a échoué, décidez si le problème est global ou local, et réparez les problèmes locaux localement. Vous pouvez essayer VectoFix avec 3 exports HD en pleine résolution avant de décider, et Pro est un achat unique de 39 €. Pour voir où votre propre SVG a perdu du détail, ouvrez-le dans [VectoFix](/vectofix) et regardez la carte des dégâts.",
      },
      { type: "p", text: "Pour aller plus loin : [comment corriger les bords crénelés après une vectorisation](/vectofix/blog/corriger-les-bords-creneles-apres-vectorisation), avec des mesures sur l'effet de la source et des réglages." },
      {
        type: "p",
        text: "Pour ne réparer que la zone abîmée sans tout refaire, lisez [comment réparer un tracé vectoriel sans retracer toute l'image](/vectofix/blog/reparer-un-trace-vectoriel-sans-retracer-toute-l-image).",
      },
      { type: "p", text: "Pour aller plus loin : tracés ouverts, trous bouchés et formes empilées : [corriger des tracés SVG cassés ou incorrects](/vectofix/blog/corriger-les-traces-svg-casses-ou-incorrects)." },
      { type: "p", text: "À lire aussi : [pourquoi mon SVG a-t-il trop de nœuds ?](/vectofix/blog/pourquoi-mon-svg-a-trop-de-noeuds), avec des mesures sur l'image source et les réglages." },
    ],
    faq: [
      {
        q: "Pourquoi mon SVG ne ressemble-t-il pas à l'image d'origine ?",
        a: "Vectoriser, c'est simplifier : on regroupe les pixels en zones de couleur et on ajuste des courbes à leurs bords, et cela fait toujours perdre quelque chose. Les traits fins, les petites contreformes et les dégradés sont les victimes habituelles.",
      },
      {
        q: "Peut-on corriger un SVG sans le redessiner à la main ?",
        a: "Oui. Retracer seulement les zones abîmées restitue le détail sans redessiner les tracés. Un outil qui mesure l'écart avec la source vous montre quelles zones le demandent.",
      },
      {
        q: "Vaut-il mieux simplifier les tracés ou retracer ?",
        a: "Simplifier réduit les nœuds mais éloigne le contour de l'original, alors que retracer restitue le détail mais ajoute des nœuds. Choisissez selon que le poids du fichier ou la fidélité compte le plus pour votre usage.",
      },
      {
        q: "VectoFix envoie-t-il mes images quelque part ?",
        a: "Non. Il fonctionne sur votre ordinateur et traite tout en local.",
      },
      {
        q: "Combien d'exports gratuits dans VectoFix ?",
        a: "Les 3 premiers exports SVG sont en pleine résolution HD. Ensuite, les exports continuent en résolution dégradée, avec coordonnées arrondies et filigrane, jusqu'à l'achat d'une licence Pro.",
      },
    ],
  }),
  make({
    slug: "pourquoi-conversion-png-svg-ne-ressemble-pas-a-l-original",
    title: "Pourquoi votre conversion PNG en SVG ne ressemble pas à l'original",
    metaTitle:
      "Pourquoi le SVG ne ressemble pas au PNG — VectoFix",
    description:
      "Une conversion PNG en SVG ne reproduit jamais les pixels à l'identique. Découvrez les 5 causes de dérive vectorielle et comment restaurer la fidélité.",
    date: "2026-10-07",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Une conversion PNG en SVG ressemble rarement à l'original, parce que convertir n'est pas copier : le logiciel doit transformer une grille de pixels colorés en formes et en courbes, et chaque étape de cette traduction simplifie quelque chose. La plupart des écarts viennent de cinq causes, et certaines se corrigent.",
      },
      {
        type: "p",
        text: "Vous attendiez que le SVG soit le PNG, en plus net. À la place, les couleurs ont bougé, une ligne fine a disparu ou les bords semblent légèrement faux. C'est normal, et ce n'est pas le signe d'une erreur de votre part. Ce guide explique d'où vient l'écart et que faire. Pour la méthode générale, voyez notre [guide pour convertir un logo PNG en SVG](/blog/convertir-logo-png-en-svg), et pour le premier diagnostic, [pourquoi votre SVG vectorisé a perdu du détail](/vectofix/blog/pourquoi-votre-svg-vectorise-a-perdu-du-detail).",
      },
      { type: "h2", text: "Pourquoi un PNG ne peut-il jamais être copié exactement en SVG ?" },
      {
        type: "p",
        text: "Un PNG stocke chaque pixel. Un SVG ne stocke aucun pixel : il stocke des formes mathématiques, avec une couleur de remplissage et un contour fait de courbes. Pour passer de l'un à l'autre, un algorithme de vectorisation regroupe les pixels semblables en zones, suit leurs frontières et leur ajuste des courbes avec une tolérance. Le résultat est une approximation par construction, et la tolérance décide de sa proximité.",
      },
      {
        type: "p",
        text: "Les tutoriels pour [convertir un PNG en SVG avec Inkscape](https://logosbynick.com/inkscape-convert-png-to-svg/) disent la même chose en pratique : la qualité de l'entrée compte, et les images complexes ou très petites donnent de mauvais résultats. C'est l'algorithme qui fonctionne comme prévu, pas un bogue.",
      },
      { type: "h2", text: "Quelles sont les cinq causes d'écart les plus courantes ?" },
      {
        type: "ul",
        items: [
          "La réduction des couleurs. Le vectoriseur fusionne les nuances voisines dans une palette limitée. Les dégradés subtils deviennent des aplats ou des bandes visibles, et une couleur peut glisser vers l'entrée de palette la plus proche.",
          "Le lissage des bords. Les courbes sont ajustées sur la frontière des pixels, si bien que les bords dentelés deviennent lisses et que de minuscules irrégularités faisant partie du dessin disparaissent.",
          "La perte des petits éléments. Les détails plus petits que la tolérance sont traités comme du bruit. Les traits fins, les petites contreformes de lettres et les points fins sont les victimes habituelles.",
          "Les angles arrondis. Un algorithme d'ajustement peut lire un angle vif comme une courbe, et adoucir des pointes qui devraient rester nettes.",
          "Une source basse résolution. Si le PNG est petit ou compressé, les pixels contiennent déjà des artefacts, et le vectoriseur trace fidèlement la poussière et le flou.",
        ],
      },
      { type: "h2", text: "Lesquelles pouvez-vous corriger, et comment ?" },
      {
        type: "p",
        text: "Commencez par la source. Un PNG plus grand et plus propre, avec moins d'artefacts de compression, se vectorise toujours mieux. Puis adaptez le préréglage à l'image : aplats pour les logos, mode détaillé pour les photos et les dégradés, noir et blanc pour le trait. Monter le nombre de couleurs aide les dégradés mais alourdit le fichier.",
      },
      {
        type: "p",
        text: "Ce que les réglages globaux ne corrigent pas, c'est un défaut local, comme une lettre fine fusionnée ou une petite contreforme bouchée. Monter la précision pour ce seul endroit dégrade le reste du fichier. Réparer uniquement la zone abîmée est la réponse propre, et nous décrivons la méthode dans [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique).",
      },
      { type: "h2", text: "Comment mesurer l'écart au lieu de le deviner ?" },
      {
        type: "p",
        text: "Comparez le SVG et le PNG au même zoom en alternant entre les deux. Ou utilisez un outil qui fait la comparaison à votre place. VectoFix réaffiche le SVG, le compare à votre PNG et donne un score de fidélité sur 100 avec une carte rouge des écarts. Certaines images, comme les rendus peints, les dégradés partout et les photos, se dégradent uniformément, et toute la carte devient rouge. Ce n'est pas un défaut de l'outil : ces images conviennent simplement mal à la vectorisation, et un format matriciel leur va peut-être mieux. Notre article sur [SVG ou PNG](/blog/svg-vs-png-lequel-choisir) vous aide à trancher.",
      },
      { type: "h2", text: "Quand faut-il accepter l'écart ?" },
      {
        type: "p",
        text: "Si le SVG sera imprimé en grand, découpé, brodé ou redimensionné, un léger décalage de couleur compte moins que des contours nets et redimensionnables, et le compromis vaut la peine. Si la couleur exacte ou le détail photographique est l'enjeu, gardez le PNG, ou n'utilisez le SVG que pour les parties qui sont de vraies formes. Les imprimeurs ont leurs propres raisons de préférer les vecteurs, expliquées dans [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel).",
      },
      { type: "h2", text: "Conclusion : attendez-vous à une approximation, puis améliorez-la là où ça compte" },
      {
        type: "p",
        text: "Un SVG converti est une approximation : jugez-le sur les zones qui comptent pour votre usage. Améliorez la source, choisissez le bon préréglage et réparez localement ce qui reste faux. [VectoFix](/vectofix) montre la carte des dégâts et vous laisse peindre sur le problème, avec 3 exports HD en pleine résolution à essayer et une licence Pro à 39 € en achat unique.",
      },
      {
        type: "p",
        text: "À lire aussi : si votre source est un petit logo reçu par mail ou une capture, voyez [vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)."
      },
      { type: "p", text: "Sur le même sujet : [pourquoi la vectorisation de logo donne souvent de mauvais résultats](/vectofix/blog/pourquoi-la-vectorisation-de-logo-donne-souvent-de-mauvais-resultats), avec des mesures sur les lettres et les couleurs." },
    ],
    faq: [
      {
        q: "Pourquoi les couleurs de mon SVG sont-elles différentes ?",
        a: "Le vectoriseur réduit le nombre de couleurs et fusionne les nuances voisines. Augmenter le nombre de couleurs vous rapproche de l'original, au prix d'un fichier plus lourd.",
      },
      {
        q: "Pourquoi une ligne fine a-t-elle disparu ?",
        a: "Les détails plus petits que la tolérance de vectorisation sont traités comme du bruit et supprimés. Peindre sur la zone pour la retracer à une échelle plus fine, ou partir d'une source de meilleure résolution, la fait revenir.",
      },
      {
        q: "Un SVG peut-il être identique pixel pour pixel à un PNG ?",
        a: "En général non. Un SVG décrit des formes, pas des pixels : il approxime donc le PNG. Il peut sembler identique à taille normale et différer quand on zoome.",
      },
      {
        q: "Le problème vient-il de mon PNG ou du convertisseur ?",
        a: "Souvent des deux. Un PNG petit, compressé ou bruité limite n'importe quel convertisseur, et les réglages globaux limitent la capacité d'un convertisseur à s'adapter aux différentes zones d'une même image.",
      },
      {
        q: "VectoFix modifie-t-il mon fichier d'origine ?",
        a: "Non. Il lit votre image, produit un SVG séparé et traite tout en local sur votre ordinateur.",
      },
    ],
  }),
  make({
    slug: "trop-de-noeuds-svg-probleme-machines-de-decoupe",
    title: "Pourquoi trop de nœuds dans un SVG posent problème aux machines de découpe",
    metaTitle:
      "Trop de nœuds SVG : impact en découpe — VectoFix",
    description:
      "Un surplus de nœuds ralentit traceurs vinyle et lasers. Comprenez pourquoi la vectorisation crée trop de points et comment alléger le SVG sans déformation.",
    date: "2026-10-07",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Trop de nœuds dans un SVG font travailler plus durement les machines de découpe, parce que le contrôleur doit suivre chaque minuscule segment : le résultat peut être un logiciel lent, des à-coups pendant la coupe et des bords rugueux. La solution est de ne garder que les nœuds dont la forme a besoin, et de vérifier leur nombre avant d'envoyer le fichier à la machine.",
      },
      {
        type: "p",
        text: "Un logo vectorisé peut sembler simple à l'écran et cacher un nombre énorme de points d'ancrage. Un laser, une découpeuse vinyle ou une CNC se moque de l'apparente simplicité : ce qui compte, c'est le nombre d'instructions reçues. Cet article explique ce qu'est un nœud, pourquoi leur nombre compte, comment le vérifier et comment le réduire sans abîmer la forme. Si vous travaillez avec un laser, notre guide pour [préparer un SVG pour LightBurn](/vectofix/blog/comment-preparer-un-svg-pour-la-decoupe-laser-lightburn) couvre le reste de la checklist.",
      },
      { type: "h2", text: "Qu'est-ce qu'un nœud, et pourquoi un SVG vectorisé en a-t-il autant ?" },
      {
        type: "p",
        text: "Un nœud, ou point d'ancrage, est un point d'un tracé où le contour peut changer de direction. Un cercle dessiné proprement à la main en demande quatre. Une vectorisation automatique suit la frontière des pixels et lui ajuste des courbes : une source rugueuse produit donc beaucoup de petits segments. Un tracé peut atteindre des dizaines de milliers de nœuds pour un seul logo, et chaque affinage du tracé en ajoute.",
      },
      {
        type: "p",
        text: "Dans les mesures propres de VectoFix, sur un logo de 900 px, sept coups de pinceau de retracé local ont fait passer le tracé d'environ 49 000 à environ 87 600 points d'ancrage. C'est le prix de la fidélité : un contour plus fidèle est un contour plus lourd, et un nombre de nœuds acceptable pour l'affichage à l'écran peut poser problème à une machine.",
      },
      { type: "h2", text: "Quel effet trop de nœuds ont-ils sur un laser, une découpeuse vinyle ou une CNC ?" },
      {
        type: "p",
        text: "Le logiciel de découpe convertit les courbes en instructions de déplacement, que la machine exécute l'une après l'autre. Un nombre de nœuds très élevé signifie un très grand nombre de minuscules déplacements.",
      },
      {
        type: "ul",
        items: [
          "Un logiciel lent : le programme de montage rame à mesure que le fichier s'alourdit, une plainte courante sur les forums de logiciels laser",
          "Un mouvement saccadé : la tête ralentit et accélère sur de minuscules segments au lieu de glisser le long d'une courbe",
          "Des bords rugueux : des courbes rendues par des milliers de petits segments droits peuvent montrer des facettes, et les coupes ou brûlures paraître irrégulières",
          "Des travaux plus longs : plus d'instructions à lire et à planifier avant même que la machine démarre",
        ],
      },
      {
        type: "p",
        text: "Les témoignages de machines qui saccadent ou perdent leur position avec de gros fichiers importés sont courants dans les communautés laser et CNC, par exemple dans [ce fil du forum LightBurn sur les trop nombreux nœuds](https://forum.lightburnsoftware.com/t/too-many-nodes/191055). Les résultats varient selon la machine et le contrôleur : voyez un nombre très élevé comme un risque à vérifier, pas comme un échec garanti.",
      },
      { type: "h2", text: "Comment vérifier le nombre de nœuds de votre SVG ?" },
      {
        type: "p",
        text: "La plupart des éditeurs vectoriels affichent le nombre de nœuds d'un tracé sélectionné, et beaucoup de logiciels de découpe le montrent aussi. Sélectionnez tout le dessin et lisez le nombre. Comme règle pratique, comparez une forme simple à son nombre de nœuds : un logo sobre avec quelques centaines de nœuds est confortable, alors qu'un logo avec des dizaines de milliers mérite un second regard.",
      },
      {
        type: "p",
        text: "VectoFix affiche en permanence le nombre de nœuds à côté du score de fidélité, parce que les deux tirent en sens opposé. Avant d'exporter, regardez les deux et décidez lequel compte le plus pour la machine que vous alimentez.",
      },
      { type: "h2", text: "Comment réduire le nombre de nœuds sans abîmer la forme ?" },
      {
        type: "ul",
        items: [
          "Vectorisez avec le bon préréglage. Des aplats pour les logos et moins de couleurs produisent bien moins de nœuds qu'un mode détaillé conçu pour les photos.",
          "Montez le filtre de parasites sur une source bruitée, pour que la poussière ne soit pas tracée en milliers de petites formes inutiles.",
          "Réparez seulement les zones abîmées au lieu de monter la précision de toute l'image. Dans VectoFix, annuler les coups de pinceau les moins utiles fait redescendre le nombre de nœuds.",
          "Utilisez les outils de votre logiciel de découpe. La fonction [Optimize Selected Shapes](https://docs.lightburnsoftware.com/1.7/Reference/OptimizeSelectedShapes/) de LightBurn peut ajuster des sections à des lignes ou des arcs et réduire les nœuds, et la même documentation conseille d'enregistrer la forme optimisée en SVG.",
          "Méfiez-vous de la simplification à l'aveugle. Dans les tests de VectoFix, une simplification en post-traitement a perdu de 12 à 33 % de fidélité pour économiser de 23 à 42 % des nœuds : regardez le résultat après chaque passe.",
        ],
      },
      { type: "h2", text: "Quand un nombre élevé de nœuds est-il acceptable ?" },
      {
        type: "p",
        text: "Pour une image seulement affichée à l'écran, ou un dessin avec un vrai détail comme un portrait ou une illustration complexe, un nombre élevé peut être le coût honnête de la fidélité. Pour tout ce qui part vers une découpeuse ou une machine à broder, visez le nombre le plus bas qui respecte encore la forme. Testez sur une chute quand le travail coûte cher. Le nombre de nœuds n'est qu'un des défauts qui finissent sur le matériau : voyez [pourquoi un mauvais SVG pose problème en découpe laser](/vectofix/blog/pourquoi-un-mauvais-svg-pose-probleme-en-decoupe-laser).",
      },
      { type: "h2", text: "Conclusion : comptez avant de couper" },
      {
        type: "p",
        text: "Le nombre de nœuds est la première chose à vérifier dans un fichier vectorisé. Gardez ce dont la forme a besoin, retirez le reste, et surveillez la fidélité pendant ce temps. [VectoFix](/vectofix) montre les deux chiffres sur une même ligne, répare uniquement les zones qui le demandent et offre 3 exports HD en pleine résolution à essayer avant une licence Pro à 39 € en achat unique. Pour l'idée plus large de contrôler un SVG avant production, lisez [ce qu'est la réparation vectorielle](/vectofix/blog/qu-est-ce-que-la-reparation-vectorielle-guide-vector-qa).",
      },
      { type: "p", text: "À lire aussi : [la checklist en 10 points avant la découpe laser](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser)." },
      {
        type: "p",
        text: "À lire aussi : une bonne partie des nœuds en trop vient de minuscules formes parasites. Voyez [comment corriger les petites formes et les artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg).",
      },
      {
        type: "p",
        text: "À lire aussi : [SVG pour Cricut, les problèmes de vectorisation courants et leurs corrections](/vectofix/blog/svg-pour-cricut-problemes-de-vectorisation-courants).",
      },
      {
        type: "p",
        text: "À lire aussi : la place de l'allègement des nœuds parmi les autres étapes de nettoyage pour une découpe vinyle, dans [comment nettoyer un vecteur SVG avant la découpe vinyle](/vectofix/blog/nettoyer-un-vecteur-avant-la-decoupe-vinyle).",
      },
      { type: "p", text: "À lire aussi : un JPG compressé peut multiplier les nœuds par plus de vingt, comme le montrent nos mesures sur [les bords crénelés après une vectorisation](/vectofix/blog/corriger-les-bords-creneles-apres-vectorisation)." },
      {
        type: "p",
        text: "La broderie pose un problème voisin, celui des formes trop fines pour un fil : voyez [préparer un SVG pour la broderie](/vectofix/blog/preparer-un-svg-pour-la-broderie-eviter-les-micro-formes)."
      },
      { type: "p", text: "À lire aussi : [pourquoi mon SVG a-t-il trop de nœuds ?](/vectofix/blog/pourquoi-mon-svg-a-trop-de-noeuds), avec des mesures sur l'image source et les réglages." },
      { type: "p", text: "À lire aussi : [comment réduire les nœuds d'un SVG sans perdre les détails importants](/vectofix/blog/reduire-les-noeuds-d-un-svg-sans-perdre-les-details-importants), avec des mesures sur la simplification." },
    ],
    faq: [
      {
        q: "Combien de nœuds est-ce trop pour un laser ?",
        a: "Il n'y a pas de chiffre universel, car cela dépend du logiciel, du contrôleur et de la forme. En pratique, un logo simple avec des dizaines de milliers de nœuds mérite d'être simplifié ou testé d'abord sur une chute.",
      },
      {
        q: "Pourquoi mon SVG vectorisé a-t-il autant de nœuds ?",
        a: "Une vectorisation automatique suit la frontière des pixels et lui ajuste de nombreuses petites courbes. Une source bruitée ou basse résolution, un préréglage détaillé et des affinages répétés ajoutent tous des nœuds.",
      },
      {
        q: "Réduire les nœuds change-t-il la forme ?",
        a: "Cela peut arriver. Retirer des nœuds éloigne le contour de l'original : vérifiez le résultat après chaque passe, et arrêtez-vous dès qu'un détail visible change.",
      },
      {
        q: "VectoFix réduit-il les nœuds automatiquement ?",
        a: "Non. Il affiche le nombre pour que vous le gardiez sous contrôle, vous laisse annuler les coups de pinceau qui alourdissent et propose des réglages comme le nombre de couleurs et le filtre de parasites. Ses propres tests ont montré qu'une post-simplification à l'aveugle coûte trop de fidélité.",
      },
      {
        q: "Peut-on réduire les nœuds dans LightBurn ?",
        a: "Oui. LightBurn propose Optimize Selected Shapes pour simplifier les formes sélectionnées, comme décrit dans sa documentation.",
      },
    ],
  }),
  make({
    slug: "pourquoi-un-mauvais-svg-pose-probleme-en-decoupe-laser",
    title: "Pourquoi un mauvais SVG pose problème en découpe laser",
    metaTitle:
      "Mauvais SVG et découpe laser : les défauts — VectoFix",
    description:
      "Tracés ouverts, doublons, trop de nœuds, formes parasites : ce que chaque défaut du SVG provoque sur la machine, et comment le repérer avant de lancer.",
    image: { src: "/images/blog/vectofix-mauvais-svg-decoupe-laser-fr.jpg", alt: "Tableau des défauts d'un SVG et de leur effet au laser : tracé ouvert, la pièce reste attachée ; formes en double, la même ligne est coupée deux fois ; trop de nœuds, logiciel lent et saccades possibles ; formes parasites, marques non voulues ; mauvaise échelle, pièce à la mauvaise taille" },
    date: "2026-10-20",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Un mauvais SVG pose problème au laser parce que la machine fait exactement ce que dit le fichier. Les tracés ouverts laissent des trous dans la découpe, les formes en double coupent deux fois, trop de nœuds ralentissent ou saccadent le mouvement, et les formes parasites brûlent des marques là où vous n'en vouliez pas. La plupart de ces défauts sont visibles dans le fichier avant d'appuyer sur démarrer.",
      },
      {
        type: "p",
        text: "Les découpeuses et graveuses laser n'interprètent pas votre intention, elles suivent des tracés. Un défaut inoffensif à l'écran devient une vraie marque sur le matériau. Cet article relie chaque défaut à son effet et à une façon de le repérer. Vous pouvez tester votre fichier en ligne gratuitement avec notre [compteur de nœuds et audit SVG laser](/vectofix/audit-svg), ou consulter notre guide dédié pour [nettoyer et réparer un SVG pour découpe laser et Cricut](/vectofix/decoupe-laser-cricut). Pour la checklist complète avant lancement, lisez [comment contrôler et préparer un SVG pour la découpe laser](/vectofix/blog/comment-preparer-un-svg-pour-la-decoupe-laser-lightburn).",
      },
      { type: "h2", text: "Que se passe-t-il avec des tracés ouverts ?" },
      {
        type: "p",
        text: "Un tracé qui ne se ferme pas laisse un trou. Pour un remplissage de gravure, le remplissage peut ne pas se comporter comme prévu ; pour une découpe, la pièce peut rester attachée à la plaque au niveau du trou. Un logiciel de découpe comme [LightBurn](https://docs.lightburnsoftware.com) peut signaler des formes ouvertes, mais seulement si on regarde. Pour réparer, reliez les deux extrémités dans votre éditeur vectoriel, puis vérifiez à nouveau que la forme est fermée.",
      },
      { type: "h2", text: "Que se passe-t-il avec des formes en double ou superposées ?" },
      {
        type: "p",
        text: "Deux formes identiques empilées signifient que le laser parcourt deux fois la même ligne. Le résultat : une coupe plus profonde ou brûlée, plus de carbonisation, plus de temps. Les doublons viennent souvent de la vectorisation et de la fusion, et sont invisibles à l'écran puisqu'ils sont exactement l'un sur l'autre.",
      },
      { type: "h2", text: "Que se passe-t-il avec trop de nœuds ?" },
      {
        type: "p",
        text: "Chaque nœud et chaque segment devient des instructions de mouvement. Les fichiers lourds peuvent ralentir le logiciel, et des utilisateurs signalent des saccades ou des coupes rugueuses avec des tracés très denses, comme dans ce [fil du forum LightBurn sur les trop nombreux nœuds](https://forum.lightburnsoftware.com/t/too-many-nodes/191055). Le comportement dépend de la machine et du contrôleur : voyez un nombre très élevé comme un risque à vérifier. Nous le traitons dans [pourquoi trop de nœuds dans un SVG posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe).",
      },
      { type: "h2", text: "Que se passe-t-il avec des formes parasites et des artefacts ?" },
      {
        type: "p",
        text: "Les taches et micro-formes deviennent de petites marques, de petites découpes ou des déplacements supplémentaires qui prennent du temps. Sur une découpe propre, elles gâchent la finition, et elles sont faciles à manquer à un zoom normal.",
      },
      { type: "h2", text: "Que se passe-t-il avec de mauvaises tailles et échelles ?" },
      {
        type: "p",
        text: "Un SVG importé à la mauvaise échelle donne une pièce trop grande ou trop petite. Confirmez toujours les dimensions dans votre logiciel de découpe et vérifiez une mesure sur la première pièce.",
      },
      { type: "h2", text: "Comment vérifier avant de couper ?" },
      {
        type: "ul",
        items: [
          "Zoomez sur les coins, les jonctions et les petits détails",
          "Remplissez les formes d'une couleur vive pour révéler trous, chevauchements et taches",
          "Lisez le nombre de nœuds et comparez-le à la complexité de la forme",
          "Cherchez les doublons en sélectionnant et en déplaçant légèrement les formes, ou avec les contrôles de votre logiciel",
          "Faites un essai sur une chute, surtout pour un matériau coûteux",
        ],
      },
      { type: "h2", text: "Conclusion : la machine croit le fichier" },
      {
        type: "p",
        text: "Tout ce qui est faux dans le fichier finira sur le matériau. Vérifiez la structure, le poids et l'échelle avant de lancer. [VectoFix](/vectofix) aide côté qualité de vectorisation, en montrant la fidélité et le nombre de nœuds et en réparant les zones abîmées, avec 3 exports en pleine résolution à essayer ; Pro est un achat unique de 39 €.",
      },
      { type: "p", text: "À lire aussi : [la checklist en 10 points avant la découpe laser](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser)." },
      {
        type: "p",
        text: "Vous découpez à la lame plutôt qu'au laser ? Voyez [les problèmes de vectorisation courants d'un SVG pour Cricut](/vectofix/blog/svg-pour-cricut-problemes-de-vectorisation-courants).",
      },
    ],
    faq: [
      {
        q: "Pourquoi mon laser coupe-t-il deux fois la même ligne ?",
        a: "Probablement des formes en double empilées dans le fichier.",
      },
      {
        q: "Pourquoi ma découpe laser n'est-elle pas fermée ?",
        a: "Le tracé est probablement ouvert ; reliez ses extrémités dans un éditeur.",
      },
      {
        q: "Trop de nœuds peuvent-ils provoquer des saccades ?",
        a: "Cela peut arriver sur certaines machines et contrôleurs ; des utilisateurs le signalent, vérifiez donc le nombre.",
      },
      {
        q: "Faut-il tester sur une chute ?",
        a: "Oui, surtout pour un matériau coûteux ou un fichier complexe.",
      },
      {
        q: "VectoFix contrôle-t-il les fichiers de découpe ?",
        a: "Il montre la fidélité et le nombre de nœuds et répare les zones abîmées ; les contrôles de structure restent le travail de votre éditeur et de votre logiciel de découpe.",
      },
    ],
  }),
  make({
    slug: "how-to-fix-an-svg-before-sending-it-to-a-laser-cutter",
    title: "How to Fix an SVG Before Laser Cutting (LightBurn, Double Lines & Nodes Checklist)",
    metaTitle:
      "Fix an SVG Before Laser Cutting: 10-Point Checklist — VectoFix",
    description:
      "Is your SVG ready for LightBurn? Ten checks before you cut: scale, open paths, double lines, too many nodes, stray shapes, layers, text as paths, plus a scrap-material test.",
    image: { src: "/images/blog/vectofix-checklist-svg-laser-en.jpg", alt: "Ten-point checklist before laser cutting an SVG, in four stages: structure (scale, closed paths, duplicates), weight (node count, stray shapes), job setup (layers, line weights, text as paths, overlaps), then a scrap test" },
    date: "2026-10-23",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Before sending an SVG to LightBurn or another laser program, check ten things: scale, closed paths, duplicate (double) lines, node count, stray shapes, layers, line weights, text converted to paths, parts that touch or overlap, and a scrap test. Ten minutes with this list saves material, machine time and failed pieces.",
      },
      {
        type: "p",
        text: "This is the short, printable version. For the full method with explanations and screenshots of each step, read our guide to [checking and preparing an SVG for laser cutting in LightBurn](/vectofix/blog/how-to-check-and-prepare-svg-for-laser-cutting-lightburn). For what each defect actually does on the machine, see [why a bad SVG can cause problems in laser cutting](/vectofix/blog/why-a-bad-svg-can-cause-problems-in-laser-cutting).",
      },
      { type: "h2", text: "How should you use this checklist?" },
      {
        type: "p",
        text: "Go through the points in order, on every file that goes to the machine, even one you have cut before: a re-exported file can pick up new defects. The list is grouped in four stages: structure, weight, job setup, then a test. Each point says what to check and how to fix it. The tool names below are LightBurn's; other laser programs have equivalents under similar names.",
      },
      { type: "h2", text: "Stage 1: is the structure of the file sound?" },
      {
        type: "ul",
        items: [
          "1. Scale. Check the dimensions in your cutting software, not only in the SVG: some editors export at a different unit or resolution. After import, measure a feature whose size you know, such as a hole or the overall width.",
          "2. Closed paths. Every shape that must be cut out or filled has to be a closed loop, otherwise the piece stays attached or the fill does nothing. In LightBurn, Close Path joins a shape's start and end when they are within 0.5 mm, and Auto-Join Selected Shapes joins many segments whose ends almost touch (within 0.05 mm).",
          "3. Duplicates (double lines). Identical shapes stacked on top of each other make the laser cut the same line twice, which widens the kerf and can burn the edge. Select everything and use Edit > Delete Duplicates in LightBurn: it removes objects with identical shape, size and position, so check by eye for near-duplicates it leaves behind.",
        ],
      },
      { type: "h2", text: "Stage 2: is the file too heavy?" },
      {
        type: "ul",
        items: [
          "4. Node count. Read it, do not guess. A simple logo with tens of thousands of nodes is a warning sign: the software slows down and some controllers stutter on long runs of tiny segments. LightBurn's [Optimize Selected Shapes](https://docs.lightburnsoftware.com/1.7/Reference/OptimizeSelectedShapes/) can reduce it; zoom in on the result afterwards, because optimisation can soften fine corners. Our article on [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines) explains where to draw the line.",
          "5. Stray shapes. Zoom in and look for specks, tiny islands and leftover fragments around the design. Each one is a separate move and burn: they waste time and leave marks. Select them with a selection box and delete them, then check the node count again. Where these shapes come from and how to prevent them at trace time: see [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg).",
        ],
      },
      { type: "h2", text: "Stage 3: is the job set up the way the machine expects?" },
      {
        type: "ul",
        items: [
          "6. Layers and colours. Put cut, score and engrave operations on distinct layers or colours, the way your software assigns settings. A cut line left on an engrave layer will not go through; an engrave area on a cut layer will be outlined instead of filled.",
          "7. Line weights. Make sure stroke widths are set the way your software reads them, so thin outlines are not treated as fills, or the reverse. When in doubt, look at the preview rather than the design view.",
          "8. Text as paths. Convert text to outlines before export, so a missing font on the machine's computer cannot change the shape or the spacing.",
          "9. Parts that touch or overlap. Overlapping parts may be cut together, cut twice, or merged into a single shape. Leave a small gap if the design allows it, or merge them on purpose with a weld or union in your editor.",
        ],
      },
      { type: "h2", text: "Stage 4: what should you test before the real piece?" },
      {
        type: "ul",
        items: [
          "10. A scrap test. Run the job, or a small part of it with the finest details, on a scrap of the same material. It checks the file and the settings together, and it is the only point on this list that catches a power or speed problem.",
        ],
      },
      {
        type: "p",
        text: "LightBurn's own [guide to getting a design laser ready](https://docs.lightburnsoftware.com/2.1/Collections/GettingADesignLaserReady/) and its [Edit menu reference](https://docs.lightburnsoftware.com/2.1/Reference/UI/EditMenu/) describe these tools in detail for your version.",
      },
      { type: "h2", text: "What if the file came from an automatic trace?" },
      {
        type: "p",
        text: "Files produced by automatic vectorization (from a PNG or a JPG) tend to have rough edges, many nodes and stray shapes, so points 4 and 5 deserve extra care. The reflex of raising the precision everywhere usually makes things worse: more nodes, and the damaged zone is often still wrong. It is better to repair the damaged zones locally, as explained in [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization).",
      },
      {
        type: "p",
        text: "That is what [VectoFix](/vectofix/en) is built for: you paint over a damaged zone and it is retraced. The app shows fidelity and node count together on one line, because they pull in opposite directions: retracing a zone makes it more accurate and heavier, and seeing both stops you from optimising blindly. VectoFix does not check layers, stroke settings or duplicates; those stay with your editor and your cutting software.",
      },
      { type: "h2", text: "Why does the order matter?" },
      {
        type: "p",
        text: "Fix structure first (scale, closed paths, duplicates), then weight (nodes, stray shapes), then job setup (layers, line weights, text, overlaps), and test last. That way you never spend time optimising a shape you will delete later, and deleting duplicates before counting nodes gives you a real figure instead of a doubled one.",
      },
      { type: "h2", text: "Conclusion: ten minutes before, a lot of material saved" },
      {
        type: "p",
        text: "A checklist beats memory, especially at the end of a long day in the workshop. Run it on every file that goes to the machine and keep it next to the laser. You can try VectoFix with 3 free HD exports; Pro is a one-time €39 purchase, with no subscription.",
      },
    ],
    faq: [
      {
        q: "What should I check before laser cutting an SVG?",
        a: "Scale, closed paths, duplicates, node count, stray shapes, layers, line weights, text as paths, overlapping parts, then a scrap test.",
      },
      {
        q: "How do I remove double lines in LightBurn?",
        a: "Select everything and use Edit > Delete Duplicates. It only removes exact copies (same shape, size and position), so check the result by eye.",
      },
      {
        q: "Why convert text to paths?",
        a: "So the shape does not change if the font is missing on the computer that drives the laser.",
      },
      {
        q: "Do I need to test on scrap?",
        a: "It is strongly advised for expensive material or fine details: it checks the file and the power and speed settings together.",
      },
      {
        q: "Does VectoFix check all of this?",
        a: "No. It helps with trace quality and node count by repairing damaged zones; the other checks are done in your editor and cutting software.",
      },
    ],
  }),
  make({
    slug: "checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser",
    title: "Checklist : corriger un SVG avant la découpe laser (LightBurn, traits doubles, nœuds)",
    metaTitle:
      "Checklist SVG avant découpe laser (LightBurn) — VectoFix",
    description:
      "Une checklist en dix points pour un SVG prêt à couper dans LightBurn ou votre logiciel laser : échelle, tracés fermés, traits doubles, nœuds, formes parasites, calques et essai sur chute.",
    image: { src: "/images/blog/vectofix-checklist-svg-laser-fr.jpg", alt: "Checklist en dix points avant la découpe laser d'un SVG, en quatre étapes : structure (échelle, tracés fermés, doublons), poids (nœuds, formes parasites), préparation (calques, épaisseurs, texte en tracés, chevauchements), puis essai sur chute" },
    date: "2026-10-23",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Avant d'envoyer un SVG dans LightBurn ou un autre logiciel laser, vérifiez dix points : l'échelle, les tracés fermés, les traits doubles (doublons), le nombre de nœuds, les formes parasites, les calques, les épaisseurs de ligne, le texte converti en tracés, les pièces qui se touchent ou se chevauchent, et un essai sur chute. Dix minutes avec cette liste économisent de la matière, du temps machine et des pièces ratées.",
      },
      {
        type: "p",
        text: "C'est la version courte, à imprimer. Pour la méthode complète, étape par étape, lisez notre guide pour [contrôler et préparer un SVG pour la découpe laser dans LightBurn](/vectofix/blog/comment-preparer-un-svg-pour-la-decoupe-laser-lightburn). Pour ce que chaque défaut provoque réellement sur la machine, voyez [pourquoi un mauvais SVG pose problème en découpe laser](/vectofix/blog/pourquoi-un-mauvais-svg-pose-probleme-en-decoupe-laser).",
      },
      { type: "h2", text: "Comment utiliser cette checklist ?" },
      {
        type: "p",
        text: "Passez les points dans l'ordre, sur chaque fichier qui part vers la machine, même un fichier déjà découpé : un fichier réexporté peut avoir récupéré de nouveaux défauts. La liste est regroupée en quatre étapes : la structure, le poids, la préparation du travail, puis l'essai. Chaque point dit quoi vérifier et comment corriger. Les noms d'outils cités sont ceux de LightBurn, dont l'interface est en anglais ; les autres logiciels laser ont des équivalents sous des noms proches.",
      },
      { type: "h2", text: "Étape 1 : la structure du fichier est-elle saine ?" },
      {
        type: "ul",
        items: [
          "1. L'échelle. Vérifiez les dimensions dans votre logiciel de découpe, pas seulement dans le SVG : certains éditeurs exportent dans une autre unité ou une autre résolution. Après l'import, mesurez un élément dont vous connaissez la taille, un trou ou la largeur totale par exemple.",
          "2. Les tracés fermés. Toute forme à découper ou à remplir doit être une boucle fermée, sinon la pièce reste attachée ou le remplissage ne fait rien. Dans LightBurn, Close Path relie le début et la fin d'une forme s'ils sont à moins de 0,5 mm, et Auto-Join Selected Shapes relie d'un coup de nombreux segments dont les extrémités se touchent presque (moins de 0,05 mm).",
          "3. Les doublons (traits doubles). Des formes identiques empilées font couper deux fois la même ligne, ce qui élargit la saignée et peut brûler le bord. Sélectionnez tout et utilisez Edit > Delete Duplicates dans LightBurn : l'outil supprime les objets de forme, de taille et de position identiques. Vérifiez à l'œil les quasi-doublons qu'il laisse passer.",
        ],
      },
      { type: "h2", text: "Étape 2 : le fichier est-il trop lourd ?" },
      {
        type: "ul",
        items: [
          "4. Le nombre de nœuds. Lisez-le, ne le devinez pas. Un logo simple avec des dizaines de milliers de nœuds est un signal d'alerte : le logiciel ralentit et certains contrôleurs saccadent sur de longues suites de minuscules segments. La fonction [Optimize Selected Shapes](https://docs.lightburnsoftware.com/1.7/Reference/OptimizeSelectedShapes/) de LightBurn peut le réduire ; zoomez ensuite sur le résultat, car l'optimisation peut adoucir des angles fins. Notre article sur [le problème des SVG avec trop de nœuds pour les machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe) aide à fixer la limite.",
          "5. Les formes parasites. Zoomez et cherchez les points, petits îlots et fragments restés autour du dessin. Chacun est un déplacement et une brûlure de plus : ils coûtent du temps et laissent des marques. Sélectionnez-les avec un cadre de sélection, supprimez-les, puis relisez le nombre de nœuds. D'où viennent ces formes et comment les éviter dès la vectorisation : voyez [comment corriger les petites formes et les artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg).",
        ],
      },
      { type: "h2", text: "Étape 3 : le travail est-il préparé comme l'attend la machine ?" },
      {
        type: "ul",
        items: [
          "6. Les calques et couleurs. Placez découpe, marquage et gravure sur des calques ou couleurs distincts, selon la façon dont votre logiciel attribue les réglages. Une ligne de coupe restée sur un calque de gravure ne traversera pas ; une zone de gravure sur un calque de coupe sera détourée au lieu d'être remplie.",
          "7. Les épaisseurs de ligne. Vérifiez que les largeurs de trait sont réglées comme votre logiciel les lit, pour que les contours fins ne soient pas traités comme des remplissages, ou l'inverse. En cas de doute, fiez-vous à l'aperçu plutôt qu'à la vue de conception.",
          "8. Le texte en tracés. Convertissez le texte en contours avant l'export, pour qu'une police absente sur l'ordinateur de la machine ne change ni la forme ni l'espacement.",
          "9. Les pièces qui se touchent ou se chevauchent. Des pièces qui se chevauchent peuvent être coupées ensemble, deux fois, ou fusionnées en une seule forme. Laissez un petit écart si le dessin le permet, ou fusionnez-les volontairement dans votre éditeur.",
        ],
      },
      { type: "h2", text: "Étape 4 : que tester avant la vraie pièce ?" },
      {
        type: "ul",
        items: [
          "10. Un essai sur chute. Lancez le travail, ou la partie qui contient les détails les plus fins, sur une chute du même matériau. L'essai contrôle le fichier et les réglages ensemble : c'est le seul point de la liste qui détecte un problème de puissance ou de vitesse.",
        ],
      },
      {
        type: "p",
        text: "Le [guide de LightBurn pour préparer un dessin à la découpe](https://docs.lightburnsoftware.com/2.1/Collections/GettingADesignLaserReady/) et sa [référence du menu Edit](https://docs.lightburnsoftware.com/2.1/Reference/UI/EditMenu/) détaillent ces outils pour votre version (documentation en anglais).",
      },
      { type: "h2", text: "Et si le fichier vient d'une vectorisation automatique ?" },
      {
        type: "p",
        text: "Les fichiers issus d'une vectorisation automatique (depuis un PNG ou un JPG) ont tendance à avoir des bords rugueux, beaucoup de nœuds et des formes parasites : les points 4 et 5 méritent donc un soin particulier. Le réflexe de monter la précision partout aggrave souvent les choses : plus de nœuds, et la zone abîmée reste fausse. Mieux vaut réparer les zones abîmées localement, comme l'explique [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique).",
      },
      {
        type: "p",
        text: "C'est le rôle de [VectoFix](/vectofix) : vous peignez sur une zone abîmée, elle est retracée. L'application affiche la fidélité et le nombre de nœuds ensemble, sur une même ligne, parce qu'ils s'opposent : retracer une zone la rend plus juste et plus lourde, et voir les deux évite d'optimiser à l'aveugle. VectoFix ne contrôle ni les calques, ni les réglages de trait, ni les doublons : ils restent du ressort de votre éditeur et de votre logiciel de découpe.",
      },
      { type: "h2", text: "Pourquoi l'ordre compte-t-il ?" },
      {
        type: "p",
        text: "Corrigez d'abord la structure (échelle, tracés fermés, doublons), puis le poids (nœuds, formes parasites), puis la préparation (calques, épaisseurs, texte, chevauchements), et testez en dernier. Vous n'optimisez ainsi jamais une forme que vous supprimerez ensuite, et supprimer les doublons avant de compter les nœuds vous donne un vrai chiffre plutôt qu'un chiffre doublé.",
      },
      { type: "h2", text: "Conclusion : dix minutes avant, beaucoup de matière économisée" },
      {
        type: "p",
        text: "Une checklist vaut mieux que la mémoire, surtout en fin de journée à l'atelier. Appliquez-la à chaque fichier qui part vers la machine et gardez-la à côté du laser. Vous pouvez essayer VectoFix avec 3 exports HD offerts ; la version Pro est un achat unique de 39 €, sans abonnement.",
      },
    ],
    faq: [
      {
        q: "Que vérifier avant de découper un SVG au laser ?",
        a: "L'échelle, les tracés fermés, les doublons, le nombre de nœuds, les formes parasites, les calques, les épaisseurs, le texte en tracés, les chevauchements, puis un essai sur chute.",
      },
      {
        q: "Comment supprimer les traits doubles dans LightBurn ?",
        a: "Sélectionnez tout et utilisez Edit > Delete Duplicates. L'outil ne supprime que les copies exactes (même forme, taille et position) : vérifiez le résultat à l'œil.",
      },
      {
        q: "Pourquoi convertir le texte en tracés ?",
        a: "Pour que la forme ne change pas si la police manque sur l'ordinateur qui pilote le laser.",
      },
      {
        q: "Faut-il tester sur une chute ?",
        a: "C'est vivement conseillé pour un matériau coûteux ou des détails fins : l'essai contrôle le fichier et les réglages de puissance et de vitesse ensemble.",
      },
      {
        q: "VectoFix vérifie-t-il tout cela ?",
        a: "Non. Il aide sur la qualité de vectorisation et le nombre de nœuds en réparant les zones abîmées ; les autres contrôles se font dans votre éditeur et votre logiciel de découpe.",
      },
    ],
  }),
  make({
    slug: "how-to-fix-tiny-shapes-and-artifacts-in-an-svg",
    title: "How to Fix Tiny Shapes and Artifacts in an SVG",
    metaTitle:
      "Fix Tiny Shapes and Specks in an SVG — VectoFix",
    description:
      "Dust, specks and micro-shapes after a trace: where they come from, how to find and remove them and how to stop them coming back, with real speckle-filter numbers.",
    image: { src: "/images/blog/vectofix-tiny-shapes-speckle-filter-en.jpg", alt: "The same heavily compressed JPG logo traced twice, shown in outline view: 2,045 shapes with the speckle filter at 0, full of tiny specks, against 168 shapes with the filter at 4" },
    date: "2026-10-26",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Tiny shapes and artefacts in a traced SVG are almost always noise from the source image that the tracer faithfully turned into shapes. Prevent them with a cleaner source and a sensible speckle filter, find them by zooming in and checking the node count, and delete only the ones that carry no meaning. If a whole area is affected, re-trace that area rather than cleaning it by hand.",
      },
      {
        type: "p",
        text: "You zoom in on a clean-looking logo and find hundreds of tiny dots, specks along the edges or microscopic shapes hidden inside larger ones. They add nodes, make the file heavier and cause trouble when it is cut or embroidered: a laser or a vinyl cutter treats each speck as a path to follow. This article explains where they come from, how to spot them, how to stop them and how to remove the ones that remain. For their effect on cutting machines, see [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines).",
      },
      { type: "h2", text: "Where do tiny shapes come from?" },
      {
        type: "p",
        text: "A tracer does not know what is dirt and what is design: it outlines every patch of colour that is large enough to pass its filter. The usual sources are:",
      },
      {
        type: "ul",
        items: [
          "Compression dust: JPG blocks and stray pixels around edges, invisible at normal size",
          "Anti-aliasing fringes: the faint in-between pixels along every edge, traced as thin slivers of an intermediate colour",
          "Scan noise: paper grain, dust and dirt from scanned artwork",
          "Colour splitting: a gradient or soft shadow broken into many small patches of near-identical colours",
          "Overly detailed settings: a very low speckle filter or a very high number of colours, which ask the tracer to follow every pixel",
        ],
      },
      {
        type: "p",
        text: "The scale of the problem is easy to underestimate. In our own tests, re-tracing a damaged area of one image with VectoFix's speckle filter at 0 produced 17,608 curves, against 1,122 with the filter at 2: fifteen times the weight, for a barely visible gain in faithfulness. Most of those extra curves were exactly the kind of specks this article is about. The image above shows the same effect on our demo logo saved as a heavily compressed JPG: 2,045 shapes with the filter at 0, 168 with the filter at 4.",
      },
      { type: "h2", text: "How do you find them?" },
      {
        type: "ul",
        items: [
          "Zoom to 400 percent and scan the edges and the empty areas, where specks hide best",
          "Fill shapes with a bright colour or switch to outline view in your vector editor, so small objects stand out against the background",
          "Separate the pieces: in [Inkscape](https://inkscape.org) 1.3 and later, Path > Split Path breaks a compound shape into its separate parts, which makes small islands selectable on their own",
          "Watch the node count: a simple-looking logo with thousands of nodes is a warning sign. VectoFix shows fidelity, node count and file size side by side after each trace, so a jump in nodes is visible at once",
        ],
      },
      { type: "h2", text: "How do you prevent them?" },
      {
        type: "p",
        text: "Prevention is cheaper than cleaning, and it starts before the trace.",
      },
      {
        type: "ul",
        items: [
          "Use a clean, large source, preferably a PNG rather than a recompressed JPG",
          "Raise the speckle filter on noisy sources. In VectoFix it runs from 0 to 20 and removes small isolated spots. The default is 4 for the Flat and Black and white presets and 2 for the Detailed preset, which keeps more fine texture",
          "Lower the number of colours for flat artwork: the Flat preset works with 64 colours, the Detailed one with 256; a two-colour logo does not need either",
          "Raise colour merging (0 to 100, 24 by default in the Flat preset) when near-identical shades produce many small patches",
        ],
      },
      {
        type: "p",
        text: "How far should you push the filter? We measured it by re-tracing damaged areas on three images, comparing the fidelity gained in those areas against the nodes added to the whole file:",
      },
      {
        type: "ul",
        items: [
          "filter 0: +76 % fidelity, but +67 % nodes",
          "filter 2: +70 % fidelity, +27 % nodes",
          "filter 4: +68 % fidelity, +23 % nodes",
          "filter 8: +62 % fidelity, +14 % nodes",
        ],
      },
      {
        type: "p",
        text: "Between 2 and 4 you lose almost nothing visible and save nodes; beyond 8 you start losing real detail. Always check the preview after each change, because too high a filter removes small parts of the design too, as explained in [why your vectorized SVG lost detail](/vectofix/blog/why-your-vectorized-svg-lost-detail).",
      },
      { type: "h2", text: "How do you remove the ones that are left?" },
      {
        type: "p",
        text: "Two approaches, depending on how many there are.",
      },
      {
        type: "p",
        text: "A few isolated specks: select them and delete them in your vector editor. Work carefully near real details, such as the dot of an i, a registered mark or the gap in a letter, and keep what carries meaning. Note that a Simplify command reduces the nodes inside each shape but does not delete the shapes themselves: a speck stays a speck, just with fewer points.",
      },
      {
        type: "p",
        text: "Hundreds of specks, or one dirty area: do not clean by hand. Re-trace instead. Raising the global filter works when the noise is everywhere, but it also thins out the clean parts of the image. That is the limit of one setting for the whole image, explained in [why one slider can't fix a whole vector trace](/vectofix/blog/one-slider-cant-fix-a-whole-image). In VectoFix you paint over the affected area and only that area is re-traced with its own settings; the Light mode uses a stronger speckle filter (8 instead of 4) and roughly halves the nodes of the repaired area. The method is detailed in [how to fix a bad vectorization without starting over](/vectofix/blog/how-to-fix-a-bad-vectorization-without-starting-over).",
      },
      { type: "h2", text: "What if specks are part of a deliberate texture?" },
      {
        type: "p",
        text: "Some artwork, such as a stipple effect, halftone dots or a deliberately grainy illustration, is made of small dots. In that case the filter is the enemy: lower it, accept the higher node count and keep the texture where it belongs. Then ask what the file is for. On screen or in print, thousands of dots are fine. On a cutter, an engraver or an embroidery machine, they can mean hours of machine time or tiny pieces that tear. A practical middle ground is to keep the texture in one area and trace the rest of the image with the usual filter. Before sending such a file to a laser, run through [this checklist for fixing an SVG before a laser cutter](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter).",
      },
      { type: "h2", text: "Conclusion: clean the source, filter sensibly, delete the rest" },
      {
        type: "p",
        text: "Tiny shapes are a trace-quality problem with a simple order of fixes: a cleaner source first, a speckle filter between 2 and 4 for most images, then local re-tracing or manual deletion for what remains. Check the node count at each step: it tells you more than your eyes at normal zoom. [VectoFix](/vectofix/en) lets you try this on your own files with 3 full-resolution exports; Pro is a one-time €39.",
      },
      {
        type: "p",
        text: "Going further: [common vectorization problems in an SVG for Cricut](/vectofix/blog/svg-for-cricut-common-vectorization-problems), and how to fix them before cutting vinyl. For the hands-on version in Inkscape, see [how to clean up an SVG vector before vinyl cutting](/vectofix/blog/how-to-clean-up-a-vector-before-vinyl-cutting).",
      },
      {
        type: "p",
        text: "For embroidery, these tiny shapes cost even more than in cutting: a thread cannot fill a shape narrower than itself. We measured it in [preparing an SVG for embroidery](/vectofix/blog/preparing-an-svg-for-embroidery-avoiding-micro-shapes)."
      },
      { type: "p", text: "The opposite problem, when the filter removes real details (dots, small holes), is measured in [why small details disappear when you convert PNG to SVG](/vectofix/blog/why-small-details-disappear-when-you-convert-png-to-svg)." },
      { type: "p", text: "Going further: when the missing thing is a detail, not an artifact: [How to fix missing details in an SVG](/vectofix/blog/how-to-fix-missing-details-in-an-svg)." },
      { type: "p", text: "Going further: when the problem is the path itself: [How to fix broken or incorrect SVG paths](/vectofix/blog/how-to-fix-broken-or-incorrect-svg-paths)." },
      { type: "p", text: "Related reading: [why does my SVG have too many nodes?](/vectofix/blog/why-does-my-svg-have-too-many-nodes), with measurements on the source image and the settings." },
    ],
    faq: [
      {
        q: "Why does my SVG have tiny dots I cannot see in the original?",
        a: "Compression dust, scan noise or faint edge pixels were traced as shapes. They are invisible at normal size in the image but become real objects in the SVG.",
      },
      {
        q: "How do I stop specks appearing?",
        a: "Use a cleaner source, raise the speckle filter on noisy images and reduce the number of colours for flat artwork.",
      },
      {
        q: "Will the speckle filter remove real details?",
        a: "If set too high, yes. In our measurements, going from 4 to 8 cut the extra nodes from 23 % to 14 % but lost 6 points of fidelity gain. Check the preview after each change.",
      },
      {
        q: "Do tiny shapes matter for cutting?",
        a: "Yes. Each one is a path the machine has to follow, which adds time and can produce pieces too small to hold.",
      },
      {
        q: "Can I delete them in bulk?",
        a: "Splitting compound paths makes small pieces selectable; for large numbers, re-trace the affected area with a stronger filter rather than deleting by hand.",
      },
    ],
  }),
  make({
    slug: "corriger-les-petites-formes-et-artefacts-dans-un-svg",
    title: "Comment corriger les petites formes et les artefacts dans un SVG",
    metaTitle:
      "Petites formes et artefacts dans un SVG — VectoFix",
    description:
      "Poussières, taches et micro-formes après une vectorisation : d'où elles viennent, comment les trouver, les supprimer et éviter qu'elles reviennent, avec les vrais chiffres du filtre de parasites.",
    image: { src: "/images/blog/vectofix-petites-formes-filtre-parasites-fr.jpg", alt: "Le même logo en JPG très compressé vectorisé deux fois, en vue contours : 2 045 formes avec le filtre de parasites à 0, pleines de petites taches, contre 168 formes avec le filtre à 4" },
    date: "2026-10-26",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Les petites formes et les artefacts d'un SVG vectorisé sont presque toujours du bruit de l'image source, que le vectoriseur a fidèlement transformé en formes. Prévenez-les avec une source plus propre et un filtre de parasites bien réglé, repérez-les en zoomant et en surveillant le nombre de nœuds, et ne supprimez que celles qui n'ont aucun sens. Si toute une zone est touchée, retracez cette zone plutôt que de la nettoyer à la main.",
      },
      {
        type: "p",
        text: "Vous zoomez sur un logo d'apparence propre et vous trouvez des centaines de petits points, des taches le long des bords ou de microscopiques formes cachées dans de plus grandes. Elles ajoutent des nœuds, alourdissent le fichier et posent problème à la découpe ou à la broderie : un laser ou une découpeuse vinyle traite chaque tache comme un tracé à suivre. Cet article explique d'où elles viennent, comment les repérer, comment les éviter et comment retirer celles qui restent. Pour leur effet sur les machines, voyez [pourquoi trop de nœuds posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe).",
      },
      { type: "h2", text: "D'où viennent les petites formes ?" },
      {
        type: "p",
        text: "Un vectoriseur ne sait pas distinguer la saleté du dessin : il contourne chaque tache de couleur assez grande pour passer son filtre. Les sources habituelles sont :",
      },
      {
        type: "ul",
        items: [
          "La poussière de compression : blocs JPG et pixels isolés autour des bords, invisibles en taille normale",
          "Les franges de lissage : les pixels intermédiaires, plus pâles, le long de chaque bord, tracés comme de fines lamelles d'une couleur intermédiaire",
          "Le bruit de numérisation : grain du papier, poussières et salissures d'un dessin scanné",
          "Le découpage des couleurs : un dégradé ou une ombre douce brisé en nombreuses petites taches de couleurs presque identiques",
          "Des réglages trop fins : un filtre de parasites très bas ou un très grand nombre de couleurs, qui demandent au vectoriseur de suivre chaque pixel",
        ],
      },
      {
        type: "p",
        text: "L'ampleur du problème se sous-estime facilement. Lors de nos propres tests, retracer une zone abîmée d'une image avec le filtre de parasites de VectoFix à 0 a produit 17 608 courbes, contre 1 122 avec le filtre à 2 : quinze fois plus lourd, pour un gain de fidélité à peine visible. La plupart de ces courbes en trop étaient exactement les taches dont parle cet article. L'image ci-dessus montre le même effet sur notre logo de démonstration enregistré en JPG très compressé : 2 045 formes avec le filtre à 0, 168 avec le filtre à 4.",
      },
      { type: "h2", text: "Comment les trouver ?" },
      {
        type: "ul",
        items: [
          "Zoomez à 400 % et parcourez les bords et les zones vides, là où les taches se cachent le mieux",
          "Remplissez les formes d'une couleur vive ou passez en affichage contour dans votre éditeur vectoriel, pour que les petits objets ressortent sur le fond",
          "Séparez les morceaux : dans [Inkscape](https://inkscape.org) 1.3 et suivants, Chemin > Séparer découpe une forme composée en ses parties, ce qui rend les petits îlots sélectionnables un par un",
          "Surveillez le nombre de nœuds : un logo d'aspect simple avec des milliers de nœuds est un signal d'alerte. VectoFix affiche côte à côte la fidélité, le nombre de nœuds et le poids du fichier après chaque tracé, si bien qu'un bond du nombre de nœuds se voit tout de suite",
        ],
      },
      { type: "h2", text: "Comment les prévenir ?" },
      {
        type: "p",
        text: "Prévenir coûte moins cher que nettoyer, et cela commence avant le tracé.",
      },
      {
        type: "ul",
        items: [
          "Partez d'une source propre et grande, de préférence un PNG plutôt qu'un JPG recompressé",
          "Montez le filtre de parasites sur les sources bruitées. Dans VectoFix, il va de 0 à 20 et supprime les petites taches isolées. Il vaut 4 par défaut dans les préréglages Aplats et Noir et blanc, et 2 dans le préréglage Détaillé, qui garde plus de texture fine",
          "Baissez le nombre de couleurs pour un dessin en aplats : le préréglage Aplats travaille avec 64 couleurs, le Détaillé avec 256 ; un logo en deux couleurs n'a besoin ni de l'un ni de l'autre",
          "Montez la fusion des teintes (de 0 à 100, 24 par défaut dans le préréglage Aplats) quand des nuances presque identiques produisent beaucoup de petites taches",
        ],
      },
      {
        type: "p",
        text: "Jusqu'où pousser le filtre ? Nous l'avons mesuré en retraçant des zones abîmées sur trois images, en comparant la fidélité gagnée dans ces zones et les nœuds ajoutés au fichier entier :",
      },
      {
        type: "ul",
        items: [
          "filtre 0 : +76 % de fidélité, mais +67 % de nœuds",
          "filtre 2 : +70 % de fidélité, +27 % de nœuds",
          "filtre 4 : +68 % de fidélité, +23 % de nœuds",
          "filtre 8 : +62 % de fidélité, +14 % de nœuds",
        ],
      },
      {
        type: "p",
        text: "Entre 2 et 4, on ne perd presque rien de visible et on économise des nœuds ; au-delà de 8, on commence à perdre de vrais détails. Vérifiez toujours l'aperçu après chaque changement, car un filtre trop haut retire aussi de petites parties du dessin, comme expliqué dans [pourquoi votre SVG vectorisé a perdu du détail](/vectofix/blog/pourquoi-votre-svg-vectorise-a-perdu-du-detail).",
      },
      { type: "h2", text: "Comment supprimer celles qui restent ?" },
      {
        type: "p",
        text: "Deux approches, selon leur nombre.",
      },
      {
        type: "p",
        text: "Quelques taches isolées : sélectionnez-les et supprimez-les dans votre éditeur vectoriel. Travaillez avec soin près des vrais détails, comme le point d'un i, un symbole de marque déposée ou l'ouverture d'une lettre, et gardez ce qui a du sens. Attention : une commande Simplifier réduit les nœuds à l'intérieur de chaque forme, mais ne supprime pas les formes elles-mêmes. Une tache reste une tache, simplement avec moins de points.",
      },
      {
        type: "p",
        text: "Des centaines de taches, ou une zone sale : ne nettoyez pas à la main, retracez. Monter le filtre global fonctionne quand le bruit est partout, mais cela appauvrit aussi les parties propres de l'image. C'est la limite d'un seul réglage pour toute l'image, expliquée dans [pourquoi un seul curseur ne peut pas réparer un tracé](/vectofix/blog/un-seul-curseur-ne-peut-pas-tout-reparer). Dans VectoFix, vous peignez la zone touchée et seule cette zone est retracée, avec ses propres réglages ; le mode Léger utilise un filtre de parasites plus fort (8 au lieu de 4) et divise à peu près par deux les nœuds de la zone réparée. La méthode est détaillée dans [comment réparer une mauvaise vectorisation sans tout recommencer](/vectofix/blog/comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer).",
      },
      { type: "h2", text: "Et si les taches font partie d'une texture voulue ?" },
      {
        type: "p",
        text: "Certains dessins, comme un effet de pointillé, une trame de points ou une illustration volontairement granuleuse, sont faits de petits points. Dans ce cas, le filtre est l'ennemi : baissez-le, acceptez un nombre de nœuds plus élevé et gardez la texture là où elle a sa place. Demandez-vous ensuite à quoi servira le fichier. À l'écran ou à l'impression, des milliers de points ne gênent pas. Sur une découpeuse, un graveur ou une brodeuse, ils peuvent coûter des heures de machine ou donner des pièces minuscules qui se déchirent. Un bon compromis consiste à garder la texture dans une seule zone et à tracer le reste de l'image avec le filtre habituel. Avant d'envoyer un tel fichier au laser, passez par [cette checklist pour corriger un SVG avant la découpe laser](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser).",
      },
      { type: "h2", text: "Conclusion : nettoyer la source, filtrer avec bon sens, supprimer le reste" },
      {
        type: "p",
        text: "Les petites formes sont un problème de qualité de vectorisation avec un ordre simple de corrections : une source plus propre d'abord, un filtre de parasites entre 2 et 4 pour la plupart des images, puis un retraçage local ou une suppression à la main pour ce qui reste. Surveillez le nombre de nœuds à chaque étape : il en dit plus que vos yeux en zoom normal. [VectoFix](/vectofix) permet d'essayer sur vos propres fichiers avec 3 exports en pleine résolution ; la version Pro est un achat unique de 39 €.",
      },
      {
        type: "p",
        text: "Pour aller plus loin : [les problèmes de vectorisation courants d'un SVG pour Cricut](/vectofix/blog/svg-pour-cricut-problemes-de-vectorisation-courants), et comment les corriger avant la découpe vinyle. Pour la méthode pas à pas dans Inkscape, voyez [comment nettoyer un vecteur SVG avant la découpe vinyle](/vectofix/blog/nettoyer-un-vecteur-avant-la-decoupe-vinyle).",
      },
      {
        type: "p",
        text: "Pour la broderie, ces petites formes coûtent encore plus cher qu'en découpe : un fil ne peut pas remplir une forme plus étroite que lui. Nous l'avons mesuré dans [préparer un SVG pour la broderie](/vectofix/blog/preparer-un-svg-pour-la-broderie-eviter-les-micro-formes)."
      },
      { type: "p", text: "Le problème inverse, quand le filtre supprime de vrais détails (points, petits trous), est mesuré dans [pourquoi les petits détails disparaissent quand on convertit un PNG en SVG](/vectofix/blog/pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg)." },
      { type: "p", text: "Pour aller plus loin : quand ce qui manque est un détail et non un artefact : [corriger les détails manquants dans un SVG](/vectofix/blog/corriger-les-details-manquants-dans-un-svg)." },
      { type: "p", text: "Pour aller plus loin : quand le problème vient du tracé lui-même : [corriger des tracés SVG cassés ou incorrects](/vectofix/blog/corriger-les-traces-svg-casses-ou-incorrects)." },
      { type: "p", text: "À lire aussi : [pourquoi mon SVG a-t-il trop de nœuds ?](/vectofix/blog/pourquoi-mon-svg-a-trop-de-noeuds), avec des mesures sur l'image source et les réglages." },
    ],
    faq: [
      {
        q: "Pourquoi mon SVG a-t-il de petits points absents de l'original ?",
        a: "De la poussière de compression, du bruit de numérisation ou de faibles pixels de bord ont été tracés comme des formes. Invisibles en taille normale dans l'image, ils deviennent de vrais objets dans le SVG.",
      },
      {
        q: "Comment éviter l'apparition de taches ?",
        a: "Partez d'une source plus propre, montez le filtre de parasites sur les images bruitées et réduisez le nombre de couleurs pour les dessins en aplats.",
      },
      {
        q: "Le filtre de parasites supprime-t-il de vrais détails ?",
        a: "S'il est trop haut, oui. Dans nos mesures, passer de 4 à 8 a ramené les nœuds ajoutés de 23 % à 14 %, mais a fait perdre 6 points de gain de fidélité. Vérifiez l'aperçu après chaque changement.",
      },
      {
        q: "Les petites formes comptent-elles pour la découpe ?",
        a: "Oui. Chacune est un tracé que la machine doit suivre, ce qui rallonge le travail et peut produire des pièces trop petites pour tenir.",
      },
      {
        q: "Peut-on les supprimer en bloc ?",
        a: "Séparer les chemins composés rend les petits morceaux sélectionnables ; s'il y en a beaucoup, retracez la zone touchée avec un filtre plus fort plutôt que de supprimer à la main.",
      },
    ],
  }),
  make({
    slug: "svg-for-cricut-common-vectorization-problems",
    title: "SVG for Cricut: Common Vectorization Problems and How to Fix Them",
    metaTitle:
      "SVG for Cricut: 6 Vectorization Problems and Their Fixes — VectoFix",
    description:
      "Vinyl, paper or iron-on: the defects in a traced SVG that spoil a Cricut or Silhouette cut (tiny shapes, thin bridges, jagged edges, too many pieces, stacked layers), and how to fix each one.",
    date: "2026-10-30",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "A traced SVG often cuts badly on a Cricut because of six defects: tiny shapes, bridges too thin to survive, jagged outlines, too many separate pieces, colours stacked instead of placed side by side, and a size that changes on import. Almost all of them come from the trace itself, not from the machine. The fix: trace in flat colours with few colours and a speckle filter, delete or merge what remains, thicken what is too thin, then check the result in Design Space and cut a small test.",
      },
      {
        type: "p",
        text: "Cutting machines for vinyl, paper and iron-on follow outlines with a blade, not a beam. A blade has a thickness and a cutting angle, and it pulls on the material at every change of direction: it is far less forgiving of small details than a screen. This article covers the defects that matter when you trace a logo or drawing for a Cricut, and it applies just as well to a Silhouette Cameo or a similar plotter. For laser-specific issues (open paths, duplicates, engraving time), see [why a bad SVG can cause problems in laser cutting](/vectofix/blog/why-a-bad-svg-can-cause-problems-in-laser-cutting).",
      },
      {
        type: "h2",
        text: "Why does a traced SVG cut badly?",
      },
      {
        type: "p",
        text: "Because automatic tracing follows pixels, not physical constraints. It faithfully reproduces everything in the image: JPG compression noise, the slight blur of anti-aliased edges, dust from a scan. Every speck becomes a shape, every pixel staircase becomes a run of tiny segments. On screen, none of it shows. Under a blade, every shape is a path to cut and every small segment a change of direction.",
      },
      {
        type: "p",
        text: "The effect is huge, even on a clean image. We traced the VectoFix demo logo, rendered sharply at 600 pixels, with the speckle filter turned off: 2,063 shapes. With the filter at 4, the default setting, the same logo gives 5 shapes, one per colour. The 2,058 extra shapes came only from the transition pixels along the edges, invisible to the naked eye. Sent to a Cricut, they would have been that many bits of confetti to cut and remove.",
      },
      {
        type: "h2",
        text: "What are the most common problems?",
      },
      {
        type: "h3",
        text: "1. Tiny shapes and specks",
      },
      {
        type: "p",
        text: "Each small speck is cut as a separate piece. On vinyl, this confetti stays stuck to the backing and makes weeding (removing the unwanted vinyl) endless; on paper, it tears out and leaves holes. It is the most frequent defect and the easiest to avoid.",
      },
      {
        type: "h3",
        text: "2. Bridges and strokes that are too thin",
      },
      {
        type: "p",
        text: "A trace keeps the thin strokes of the image as they are: the inside of an “e”, a letter's serif, the outline of a line drawing. If those parts are thinner than the material can hold, the blade tears them, or they lift during weeding and transfer. The limit depends on the material (vinyl, iron-on, card): only a test will tell you.",
      },
      {
        type: "h3",
        text: "3. Jagged or wobbly outlines",
      },
      {
        type: "p",
        text: "A source that is too small or too compressed gives stair-stepped or wavy edges. The blade follows every irregularity: the cut edge is rough, and the many changes of direction can snag or tear thin materials.",
      },
      {
        type: "h3",
        text: "4. Too many separate pieces",
      },
      {
        type: "p",
        text: "A design cut into dozens of pieces that almost touch (the letters of a word, the parts of a pattern) multiplies weeding time and the risk of losing a piece during transfer. Often those pieces should form a single one.",
      },
      {
        type: "h3",
        text: "5. Stacked colours",
      },
      {
        type: "p",
        text: "Many tracers stack colours: a large background, then a shape on top, then another. On screen, the result is perfect. But cutting software usually puts each colour on its own mat and cuts the whole shape, including the hidden part. You get pieces that overlap instead of fitting together, and double thickness in places with iron-on.",
      },
      {
        type: "h3",
        text: "6. Wrong size on import",
      },
      {
        type: "p",
        text: "Depending on the unit and dimensions declared in the SVG, the file may arrive larger or smaller than expected. An 8 cm logo arriving at 30 cm, or the other way round, changes everything: thin parts become impossible to cut, or the design no longer fits the material.",
      },
      {
        type: "h2",
        text: "How should you trace an image for a Cricut?",
      },
      {
        type: "p",
        text: "The best fix is the one you do not have to make. Before you even trace, a few choices remove most defects:",
      },
      {
        type: "ul",
        items: [
          "Start from the largest, cleanest image you have: a PNG rather than a compressed JPG, the original rather than a screenshot.",
          "Trace in flat colours (in VectoFix, the “Flat (logo, illustration)” preset) or in black and white for a single-colour design. The “Detailed” preset is for images with gradients, which do not cut.",
          "Keep the colour count low: each colour is a layer of material to cut, weed and stack. Two to four colours remain reasonable for a vinyl project.",
          "Leave the speckle filter on: it is what removes tiny shapes. Only lower it if real details disappear.",
          "Prefer “Curves” mode over “Polygons”: an outline made of curves gives a smoother cut than a run of straight segments.",
        ],
      },
      {
        type: "p",
        text: "For details on the filter setting and its effects, see [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg), which gives measured figures at 0, 2, 4 and 8.",
      },
      {
        type: "h2",
        text: "How do you fix an SVG before sending it to the Cricut?",
      },
      {
        type: "p",
        text: "If the file is already traced, here are the fixes, in the order to do them:",
      },
      {
        type: "ul",
        items: [
          "Delete the remaining tiny shapes. If there are hundreds, re-trace the area with a stronger filter instead: deleting by hand takes longer.",
          "Merge shapes that touch and share a colour. In Design Space, that is what the Weld tool does; in Inkscape, Union. The letters of a script word then become a single piece.",
          "Thicken or remove parts that are too thin. A vector editor lets you add a stroke to the shape or offset it outwards; if the detail adds nothing at the final size, remove it.",
          "Remove the hidden parts of stacked colours, so each colour exists only where it is visible. In an editor, subtracting or cutting one shape with another does this cleanly.",
          "Add a weeding box if the design has many small pieces: a rectangle cut around the design, which peels off in one go.",
          "Check the dimensions after import, then cut a small test on an offcut of the intended material first.",
        ],
      },
      {
        type: "p",
        text: "Node count matters too: an outline loaded with useless nodes slows the machine down and causes micro-jerks. We explain why in [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines). And most points of our [checklist before a laser cutter](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter) apply to a blade as well: closed shapes, no duplicates, checked scale.",
      },
      {
        type: "p",
        text: "The exact names and locations of tools change from one Design Space version to the next: for the current procedure, refer to the [Cricut help centre](https://help.cricut.com). In Silhouette Studio, the logic is the same with equivalent tools.",
      },
      {
        type: "h2",
        text: "How does VectoFix help with cutting?",
      },
      {
        type: "p",
        text: "VectoFix works upstream: it traces your image and shows you where the result departs from the original. The “Damage map” view colours the damaged areas, and a fidelity score out of 100 is shown with the node count and file size. Holding the space bar shows the original for comparison. When an area has gone wrong, a thin letter cut in two or a wobbly outline, you paint over it with the brush and it re-traces itself.",
      },
      {
        type: "p",
        text: "The “Light” treatment mode is useful for cutting: according to our measurements, it adds half as many nodes as “Faithful” mode, for 6 fewer fidelity points in the repaired area. The advanced settings (colours, colour merging, speckle filter, corner threshold, curves or polygons) let you adjust the trace before you start.",
      },
      {
        type: "p",
        text: "What VectoFix does not do: it does not thicken thin parts, weld shapes together or add a weeding box. Those steps remain for your editor or the machine's software. Our page on [cleaning an SVG for laser cutting and Cricut](/vectofix/decoupe-laser-cricut) sums up what it brings to both uses.",
      },
      {
        type: "h2",
        text: "Conclusion: design for the blade, not the pixel",
      },
      {
        type: "p",
        text: "A file that looks perfect on screen can fail under a blade. Trace in flat colours with few colours and the speckle filter on, remove the confetti, weld what should be welded, thicken what is too thin, then test on an offcut before the real cut. [VectoFix](/vectofix/en) works offline on Windows; it gives you 3 full-resolution exports to try it, then the Pro version is a one-time €39.",
      },
      {
        type: "p",
        text: "Going further: for the step-by-step cleanup in Inkscape (union, difference, outset, simplify, Plain SVG or DXF export), see [how to clean up an SVG vector before vinyl cutting](/vectofix/blog/how-to-clean-up-a-vector-before-vinyl-cutting).",
      },
      { type: "p", text: "Going further: where sawtooth outlines come from and how to fix them, in [how to fix jagged edges after image vectorization](/vectofix/blog/how-to-fix-jagged-edges-after-image-vectorization)." },
      { type: "p", text: "Starting from a PNG or JPEG logo rather than an existing SVG? The settings that matter before cutting, measured on a real example, are in [logo for vinyl cutting: vectorizing to cut](/blog/logo-for-vinyl-cutting-cricut)." },
    ],
    faq: [
      {
        q: "Why does my traced SVG cut badly on my Cricut?",
        a: "Because the trace reproduces the image's noise: tiny shapes, strokes that are too thin, jagged edges and stacked colours. A blade is far less tolerant of these defects than a screen.",
      },
      {
        q: "How can I make weeding easier?",
        a: "Remove tiny shapes, weld pieces that touch, keep the design bold and add a weeding box around it.",
      },
      {
        q: "Which trace settings should I use for a Cricut?",
        a: "Flat colours, few colours, the speckle filter on, and curves rather than polygons.",
      },
      {
        q: "Why do my colours overlap after cutting?",
        a: "Because the tracer stacked the colours instead of placing them side by side: each layer is cut whole, including the hidden part. Remove the covered parts before import.",
      },
      {
        q: "Does VectoFix prepare files for Cricut?",
        a: "It improves trace quality and repairs failed areas; welding, thickening and layout are then done in your editor or in Design Space.",
      },
    ],
  }),
  make({
    slug: "svg-pour-cricut-problemes-de-vectorisation-courants",
    title: "SVG pour Cricut : problèmes de vectorisation courants et comment les corriger",
    metaTitle:
      "SVG pour Cricut : 6 problèmes de vectorisation et leurs corrections — VectoFix",
    description:
      "Vinyle, papier ou flex : les défauts d'un SVG vectorisé qui gâchent une découpe Cricut ou Silhouette (micro-formes, ponts trop fins, bords en escalier, trop de pièces, calques empilés), et comment corriger chacun.",
    date: "2026-10-30",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Un SVG vectorisé se découpe souvent mal sur une Cricut à cause de six défauts : des formes minuscules, des ponts trop fins qui se déchirent, des contours en escalier, trop de pièces séparées, des couleurs empilées au lieu de juxtaposées et une taille faussée à l'import. Presque tous viennent de la vectorisation elle-même, pas de la machine. La solution : vectoriser en aplats avec peu de couleurs et un filtre de parasites, supprimer ou fusionner ce qui reste, épaissir ce qui est trop fin, puis vérifier le résultat dans Design Space et couper un petit essai.",
      },
      {
        type: "p",
        text: "Les machines de découpe pour vinyle, papier et flex thermocollant suivent des contours avec une lame, pas avec un faisceau. Une lame a une épaisseur, un angle d'attaque, et elle tire sur la matière à chaque changement de direction : elle pardonne beaucoup moins les petits détails qu'un écran. Cet article passe en revue les défauts qui comptent quand on vectorise un logo ou un dessin pour une Cricut, et vaut aussi pour une Silhouette Cameo ou un plotter équivalent. Pour les problèmes propres au laser (tracés ouverts, doublons, temps de gravure), voyez [pourquoi un mauvais SVG pose problème en découpe laser](/vectofix/blog/pourquoi-un-mauvais-svg-pose-probleme-en-decoupe-laser).",
      },
      {
        type: "h2",
        text: "Pourquoi un SVG vectorisé se découpe-t-il mal ?",
      },
      {
        type: "p",
        text: "Parce qu'une vectorisation automatique suit des pixels, pas des contraintes physiques. Elle reproduit fidèlement tout ce que contient l'image : le bruit de compression d'un JPG, le léger flou du lissage des bords, les poussières d'un scan. Chaque tache devient une forme, chaque escalier de pixels devient une suite de petits segments. À l'écran, tout cela est invisible. Sous une lame, chaque forme est un tracé à découper et chaque petit segment un changement de direction.",
      },
      {
        type: "p",
        text: "Le phénomène est massif, même sur une image propre. Nous avons vectorisé le logo de démonstration de VectoFix, rendu net à 600 pixels, avec le filtre de parasites désactivé : 2 063 formes. Avec le filtre à 4, le réglage par défaut, le même logo donne 5 formes, une par couleur. Les 2 058 formes en trop venaient uniquement des pixels de transition sur les bords, invisibles à l'œil nu. Envoyées à une Cricut, elles auraient été autant de confettis à découper et à retirer.",
      },
      {
        type: "h2",
        text: "Quels sont les problèmes les plus courants ?",
      },
      {
        type: "h3",
        text: "1. Les micro-formes et les taches",
      },
      {
        type: "p",
        text: "Chaque petite tache est découpée comme une pièce séparée. Sur du vinyle, ces confettis restent collés au support et rendent l'échenillage (le retrait du vinyle inutile) interminable ; sur du papier, ils s'arrachent et laissent des trous. C'est le défaut le plus fréquent et le plus simple à éviter.",
      },
      {
        type: "h3",
        text: "2. Les ponts et les traits trop fins",
      },
      {
        type: "p",
        text: "Une vectorisation garde les traits fins de l'image tels quels : l'intérieur d'un « e », l'empattement d'une lettre, le contour d'un dessin au trait. Si ces parties sont plus fines que ce que la matière supporte, la lame les déchire, ou elles se soulèvent à l'échenillage et au transfert. Le seuil dépend de la matière (vinyle, flex, carton) : seul un essai le dira.",
      },
      {
        type: "h3",
        text: "3. Les contours en escalier ou ondulés",
      },
      {
        type: "p",
        text: "Une source trop petite ou trop compressée donne des bords en escalier ou qui ondulent. La lame suit fidèlement chaque irrégularité : le bord découpé est rugueux, et les multiples changements de direction peuvent accrocher ou déchirer les matières fines.",
      },
      {
        type: "h3",
        text: "4. Trop de pièces séparées",
      },
      {
        type: "p",
        text: "Un dessin découpé en dizaines de morceaux qui se touchent presque (lettres d'un mot, éléments d'un motif) multiplie le temps d'échenillage et le risque de perdre une pièce au transfert. Souvent, ces morceaux devraient former une seule pièce.",
      },
      {
        type: "h3",
        text: "5. Les couleurs empilées",
      },
      {
        type: "p",
        text: "Beaucoup de vectoriseurs empilent les couleurs : un grand fond, puis une forme par-dessus, puis une autre. À l'écran, le résultat est parfait. Mais un logiciel de découpe range en général chaque couleur sur son propre tapis et découpe toute la forme, y compris la partie cachée. Vous obtenez des pièces qui se chevauchent au lieu de s'emboîter, et une épaisseur doublée à certains endroits en flex.",
      },
      {
        type: "h3",
        text: "6. Une mauvaise taille à l'import",
      },
      {
        type: "p",
        text: "Selon l'unité et les dimensions déclarées dans le SVG, le fichier peut arriver plus grand ou plus petit que prévu. Un logo de 8 cm qui arrive à 30 cm, ou l'inverse, change tout : les parties fines deviennent impossibles à découper, ou le motif ne tient plus sur la matière.",
      },
      {
        type: "h2",
        text: "Comment vectoriser une image pour une Cricut ?",
      },
      {
        type: "p",
        text: "La meilleure correction est celle qu'on n'a pas à faire. Avant même de vectoriser, quelques choix éliminent la plupart des défauts :",
      },
      {
        type: "ul",
        items: [
          "Partez de l'image la plus grande et la plus propre dont vous disposez : un PNG plutôt qu'un JPG compressé, l'original plutôt qu'une capture d'écran.",
          "Vectorisez en aplats (dans VectoFix, le préréglage « Aplats (logo, illustration) ») ou en noir et blanc pour un motif d'une seule couleur. Le préréglage « Détaillé » sert aux images à dégradés, qui ne se découpent pas.",
          "Gardez peu de couleurs : chaque couleur est une couche de matière à découper, peler et superposer. Deux à quatre couleurs restent raisonnables pour un projet en vinyle.",
          "Laissez le filtre de parasites actif : c'est lui qui écarte les micro-formes. Ne le baissez que si de vrais détails disparaissent.",
          "Préférez le mode « Courbes » au mode « Polygones » : un contour fait de courbes donne une découpe plus régulière qu'une suite de segments droits.",
        ],
      },
      {
        type: "p",
        text: "Pour le détail du réglage du filtre et de ses effets, voyez [comment corriger les petites formes et les artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg), qui donne les chiffres mesurés à 0, 2, 4 et 8.",
      },
      {
        type: "h2",
        text: "Comment corriger un SVG avant de l'envoyer à la Cricut ?",
      },
      {
        type: "p",
        text: "Si le fichier est déjà vectorisé, voici les corrections, dans l'ordre où les faire :",
      },
      {
        type: "ul",
        items: [
          "Supprimez les micro-formes restantes. S'il y en a des centaines, retracez plutôt la zone avec un filtre plus fort : supprimer à la main prend plus de temps.",
          "Fusionnez les formes qui se touchent et ont la même couleur. Dans Design Space, c'est le rôle de l'outil Souder (Weld) ; dans Inkscape, de l'union. Les lettres d'un mot en écriture liée deviennent ainsi une seule pièce.",
          "Épaississez ou supprimez les parties trop fines. Un éditeur vectoriel permet d'ajouter un contour à la forme ou de la décaler vers l'extérieur ; si le détail n'apporte rien à la taille finale, retirez-le.",
          "Supprimez les parties cachées des couleurs empilées, pour que chaque couleur n'existe que là où elle se voit. Dans un éditeur, la soustraction ou la découpe d'une forme par une autre le fait proprement.",
          "Ajoutez un cadre d'échenillage si le motif comporte beaucoup de petites pièces : un rectangle découpé autour du dessin, qui se pèle d'un seul geste.",
          "Vérifiez les dimensions après import, puis découpez d'abord un petit essai sur une chute de la matière prévue.",
        ],
      },
      {
        type: "p",
        text: "Le nombre de nœuds compte aussi : un contour chargé de nœuds inutiles ralentit la machine et produit des micro-saccades. Nous l'expliquons dans [pourquoi trop de nœuds posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe). Et la plupart des points de notre [checklist avant la découpe laser](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser) valent aussi pour la lame : formes fermées, pas de doublons, échelle vérifiée.",
      },
      {
        type: "p",
        text: "Les noms et l'emplacement exacts des outils changent d'une version de Design Space à l'autre : pour la procédure à jour, référez-vous au [centre d'aide Cricut](https://help.cricut.com). Sur Silhouette Studio, la logique est la même avec des outils équivalents.",
      },
      {
        type: "h2",
        text: "En quoi VectoFix aide-t-il pour la découpe ?",
      },
      {
        type: "p",
        text: "VectoFix intervient en amont : il vectorise votre image et vous montre où le résultat s'écarte de l'original. La vue « Carte des dégradations » colore les zones abîmées, et un score de fidélité sur 100 s'affiche avec le nombre de nœuds et le poids du fichier. Maintenir la barre d'espace affiche l'original pour comparer. Quand une zone est ratée, une lettre fine coupée en deux ou un contour qui ondule, vous la repeignez au pinceau et elle se retrace seule.",
      },
      {
        type: "p",
        text: "Le mode de traitement « Léger » est utile pour la découpe : d'après nos mesures, il produit deux fois moins de nœuds supplémentaires que le mode « Fidèle », pour 6 points de fidélité en moins dans la zone réparée. Les réglages avancés (couleurs, fusion des teintes, filtre de parasites, seuil d'angle, courbes ou polygones) permettent d'ajuster le tracé avant de commencer.",
      },
      {
        type: "p",
        text: "Ce que VectoFix ne fait pas : il n'épaissit pas les parties fines, ne soude pas les formes entre elles et n'ajoute pas de cadre d'échenillage. Ces étapes restent à faire dans votre éditeur ou dans le logiciel de la machine. Notre page [nettoyer un SVG pour la découpe laser et Cricut](/vectofix/decoupe-laser-cricut) résume ce qu'il apporte pour ces deux usages.",
      },
      {
        type: "h2",
        text: "Conclusion : concevoir pour la lame, pas pour le pixel",
      },
      {
        type: "p",
        text: "Un fichier qui paraît parfait à l'écran peut échouer sous une lame. Vectorisez en aplats avec peu de couleurs et le filtre de parasites actif, supprimez les confettis, soudez ce qui doit l'être, épaississez le trop fin, puis testez sur une chute avant de lancer la vraie découpe. [VectoFix](/vectofix) fonctionne hors ligne sur Windows ; il offre 3 exports en pleine résolution pour l'essayer, puis la version Pro coûte 39 € en achat unique.",
      },
      {
        type: "p",
        text: "Pour aller plus loin : la séquence de nettoyage pas à pas dans Inkscape (union, différence, dilatation, simplification, export en SVG simple ou DXF) est détaillée dans [comment nettoyer un vecteur SVG avant la découpe vinyle](/vectofix/blog/nettoyer-un-vecteur-avant-la-decoupe-vinyle).",
      },
      { type: "p", text: "Pour aller plus loin : l'origine des contours en dents de scie et leur correction, dans [comment corriger les bords crénelés après une vectorisation](/vectofix/blog/corriger-les-bords-creneles-apres-vectorisation)." },
      { type: "p", text: "Vous partez d'un logo en PNG ou en JPEG plutôt que d'un SVG existant ? Les réglages qui comptent avant la découpe, mesurés sur un exemple réel, sont dans [logo pour la découpe vinyle : vectoriser pour couper](/blog/logo-pour-decoupe-vinyle-cricut)." },
    ],
    faq: [
      {
        q: "Pourquoi mon SVG vectorisé se découpe-t-il mal sur ma Cricut ?",
        a: "Parce que la vectorisation reproduit le bruit de l'image : micro-formes, traits trop fins, bords en escalier et couleurs empilées. Une lame est bien moins tolérante qu'un écran à ces défauts.",
      },
      {
        q: "Comment faciliter l'échenillage ?",
        a: "Supprimez les micro-formes, soudez les pièces qui se touchent, gardez un dessin franc et ajoutez un cadre d'échenillage autour du motif.",
      },
      {
        q: "Quels réglages de vectorisation choisir pour une Cricut ?",
        a: "Des aplats, peu de couleurs, le filtre de parasites actif et des courbes plutôt que des polygones.",
      },
      {
        q: "Pourquoi mes couleurs se chevauchent-elles après la découpe ?",
        a: "Parce que le vectoriseur a empilé les couleurs au lieu de les juxtaposer : chaque couche est découpée en entier, y compris la partie cachée. Retirez les parties masquées avant l'import.",
      },
      {
        q: "VectoFix prépare-t-il les fichiers pour Cricut ?",
        a: "Il améliore la qualité de la vectorisation et répare les zones ratées ; la soudure, l'épaississement et la mise en page se font ensuite dans votre éditeur ou dans Design Space.",
      },
    ],
  }),
  make({
    slug: "how-to-clean-up-a-vector-before-vinyl-cutting",
    title: "How to Clean Up an SVG Vector Before Vinyl Cutting (Cricut & Silhouette Studio)",
    metaTitle: "Clean Up an SVG Before Vinyl Cutting: Step by Step in Inkscape — VectoFix",
    description: "Specks, shapes to merge, stacked colours, lines too thin, nodes, size and import format: the cleanup sequence for a traced SVG in Inkscape before vinyl cutting on a Cricut or Silhouette.",
    date: "2026-11-02",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "To clean a traced SVG before vinyl cutting, work in this order: first check that the trace is worth cleaning, delete specks, merge shapes of the same colour, remove the hidden parts of stacked colours, thicken what is too thin, reduce nodes with care, then set the size and save format before importing into Cricut Design Space or Silhouette Studio. Cut a test on scrap before the real job. All of this can be done in a free editor such as Inkscape.",
      },
      {
        type: "p",
        text: "This article is the hands-on companion to [SVG for Cricut: common vectorization problems](/vectofix/blog/svg-for-cricut-common-vectorization-problems), which explains why these defects spoil a cut. Here we go to the workbench: which commands to use, in what order, and which traps to avoid. Menus are those of Inkscape 1.x, with their keyboard shortcuts; the same logic applies in Illustrator or Affinity Designer with the equivalent tools.",
      },
      {
        type: "h2",
        text: "Is the trace worth cleaning, or should you redo it?",
      },
      {
        type: "p",
        text: "Ask this before opening Inkscape, because no amount of cleanup saves a bad trace. Zoom to 200 or 400% on edges and fine details. If outlines wobble everywhere, letters are merged or cut in half, or colours are poorly separated, the problem is the vectorization: retrace from a cleaner source or with other settings, as explained in [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization).",
      },
      {
        type: "p",
        text: "A simple rule of thumb: if you count hundreds of small specks, do not delete them by hand, retrace with a stronger speckle filter. Our measurements on the VectoFix demo logo give 2,045 shapes with the filter at 0 against 168 with the filter at 4; details are in [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg). Manual cleanup finishes a good trace; it does not rescue a bad one.",
      },
      {
        type: "h2",
        text: "How do you delete specks and group shapes?",
      },
      {
        type: "h3",
        text: "Find and delete specks",
      },
      {
        type: "p",
        text: "Open the Layers and Objects panel (Ctrl+Shift+L) to see how many objects the file holds. If each colour is already a single path, the specks are bundled into that path with their neighbours: select it and split it into pieces. Choose the command carefully. Path > Break Apart (Ctrl+Shift+K) also turns holes into solid shapes: the inside of an 'o' or an 'a' becomes a black disc. Since Inkscape 1.2, Path > Split Path separates the pieces while keeping holes; use that instead.",
      },
      {
        type: "p",
        text: "Once the pieces are separated, delete the isolated specks by clicking them or dragging a selection box around them. Keep dots that mean something: the dot of an i, punctuation, a deliberate detail of the design. Inkscape has no select-by-size; for a few dozen specks, by hand is fine; beyond that, retrace.",
      },
      {
        type: "h3",
        text: "Merge by colour",
      },
      {
        type: "p",
        text: "For cutting, each colour should ideally be a single object. Click a shape, then Edit > Select Same > Fill Color: every shape of that colour is selected. Path > Union (Ctrl++) merges them. Shapes that touch or overlap become one piece with no cut line inside: the equivalent of Design Space's Weld tool, done once in the file. Repeat for each colour.",
      },
      {
        type: "h2",
        text: "How do you handle stacked colours?",
      },
      {
        type: "p",
        text: "Many tracers stack colours: a large background, then a shape on top. On screen it looks perfect; when cut, each colour is cut whole, including the hidden part, and the vinyl layers overlap instead of fitting together. You need to cut away each lower colour wherever another one covers it.",
      },
      {
        type: "ul",
        items: [
          "Select the top shape and duplicate it (Ctrl+D), because the next operation consumes the top object.",
          "Add the lower shape to the selection (Shift+click).",
          "Path > Difference (Ctrl+-): the top copy is subtracted from the lower shape, which is now hollowed out exactly where the other colour sits.",
          "Repeat for each pair of stacked colours, from the background forward.",
        ],
      },
      {
        type: "p",
        text: "For deliberately layered vinyl, where one colour is applied over another to avoid gaps between layers, you keep a slight overlap instead: hollow out the lower colour, then outset the top shape slightly, as described in the next step. Either way, decide how the layers will stack before you cut.",
      },
      {
        type: "h2",
        text: "How do you thicken parts that are too thin?",
      },
      {
        type: "p",
        text: "A line that is too thin tears under the blade or lifts during weeding. Binghamton University's MakerLab gives, in its [vinyl cutting guidelines](https://www.binghamton.edu/libraries/about/locations/makerlab/services/vinyl-cutting/), a reference of about 0.5 mm for minimum line thickness, and recommends text of 10 pt or more for comfortable weeding. Treat it as an order of magnitude, not a rule: the real threshold depends on the vinyl, the blade and the pressure. Measure your thinnest parts at final size, not on screen.",
      },
      {
        type: "p",
        text: "Three ways to thicken in Inkscape:",
      },
      {
        type: "ul",
        items: [
          "Path > Outset (Ctrl+)) grows the whole shape by a fixed step set in the preferences (Behavior > Steps, 2 px by default). Fast, but it thickens everything, including parts that were already thick enough, and it rounds sharp corners.",
          "Path > Dynamic Offset (Ctrl+J) adds a handle you drag to set the thickness by eye. Then convert it to a path (Path > Object to Path, Ctrl+Shift+C) before export.",
          "Add a stroke in the same colour as the fill, then Path > Stroke to Path (Ctrl+Alt+C) and a union with the shape: the most precise method for thickening line art.",
        ],
      },
      {
        type: "p",
        text: "If a detail is still too thin after thickening, the best fix is often to remove it or enlarge the design. A logo cut 5 cm wide does not have the same constraints as one cut at 20 cm.",
      },
      {
        type: "h2",
        text: "Should you reduce the number of nodes?",
      },
      {
        type: "p",
        text: "An outline crowded with nodes makes the blade change direction constantly, which can snag thin materials; we explain why in [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines). Path > Simplify (Ctrl+L) removes some, but use it carefully: one pass is usually enough, and every extra pass rounds corners a little more and distorts letters. After simplifying, lay the shape over an original copy to check that the outlines have not moved.",
      },
      {
        type: "p",
        text: "The most effective approach is still to produce a light trace at vectorization time, in curves rather than polygons, instead of simplifying afterwards.",
      },
      {
        type: "h2",
        text: "How do you prepare the file for Design Space or Silhouette Studio?",
      },
      {
        type: "ul",
        items: [
          "Set the size in millimetres or inches. In File > Document Properties (Ctrl+Shift+D), choose your unit and give the document the final size of the design. After import, check one measurement: an SVG can arrive at a different scale depending on its declared units.",
          "Save as Plain SVG. File > Save a Copy, format 'Plain SVG': Inkscape-specific metadata is dropped, which avoids surprises on import.",
          "Silhouette Studio: the free Basic Edition does not import SVG files; you need Designer Edition or higher. Otherwise, export a DXF from Inkscape (Desktop Cutting Plotter, DXF R14), which Basic accepts. DXF does not keep colours, so split them into one file per colour.",
          "Add a weeding box if the design has many small pieces: an unfilled rectangle with a stroke, slightly larger than the design, cut with it and peeled in one go.",
          "Remember to mirror iron-on (HTV): it is cut face down, adhesive side up. Design Space offers the option on the mat preparation screen; do not also flip the file yourself.",
        ],
      },
      {
        type: "p",
        text: "Finally, cut a small version on a scrap of the intended material: does the blade follow the curves without snagging, do the thin parts survive weeding, is the size right? For laser cutting the checks differ slightly (closed paths, duplicates): see our [laser cutting checklist](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter).",
      },
      {
        type: "h2",
        text: "Where does VectoFix fit in this cleanup?",
      },
      {
        type: "p",
        text: "At the very start, at the 'is the trace worth cleaning?' step. VectoFix traces your image and measures where the result departs from the original: the Damage map view colours damaged areas, and a fidelity score out of 100 is shown with the node count. When a thin letter is broken or an outline wobbles, you paint over the area with the brush and it retraces itself, without starting over. The speckle filter and curves mode produce an already lighter trace before you reach Inkscape.",
      },
      {
        type: "p",
        text: "What VectoFix does not do: it does not thicken lines, merge shapes, hollow out stacked colours or handle mirroring. Those steps stay in Inkscape or your machine's software. Our [SVG cleanup page for laser and Cricut](/vectofix/decoupe-laser-cricut) sums up what it brings to these uses.",
      },
      {
        type: "h2",
        text: "Conclusion: a clean trace, then six moves",
      },
      {
        type: "p",
        text: "A traced SVG is a cutting draft. First check that it is good, then delete specks, merge by colour, hollow out stacked colours, thicken what is too thin, lighten nodes without distortion, set size and format, and test on scrap. Twenty minutes in Inkscape saves a spoiled roll of vinyl. [VectoFix](/vectofix/en) runs offline on Windows; it offers 3 full-resolution exports to try it, then Pro is a one-time €39.",
      },
      { type: "p", text: "To cut down cleanup upstream, right from vectorizing the logo (color merging, speck filter), see [logo for vinyl cutting: vectorizing to cut](/blog/logo-for-vinyl-cutting-cricut)." },
      {
        type: "p",
        text: "If the same logo also has to be embroidered, the requirements change: minimum stroke width, text size, number of colours. See [preparing an SVG for embroidery](/vectofix/blog/preparing-an-svg-for-embroidery-avoiding-micro-shapes)."
      },
    ],
    faq: [
      {
        q: "What free software can I use to clean an SVG before vinyl cutting?",
        a: "Inkscape, free and open source, does everything needed: union, difference, outset, dynamic offset, simplify, and saving as Plain SVG or DXF.",
      },
      {
        q: "Why do the insides of my letters turn black after splitting a path?",
        a: "Break Apart turns holes into solid shapes. Since Inkscape 1.2, use Split Path, which keeps the holes.",
      },
      {
        q: "What is the minimum line thickness for vinyl?",
        a: "About 0.5 mm is a commonly given reference, but the real threshold depends on the vinyl, blade and pressure: measure at final size and test on scrap.",
      },
      {
        q: "Why won't my SVG open in Silhouette Studio?",
        a: "The free Basic Edition of Silhouette Studio does not import SVG files. You need Designer Edition or higher, or export a DXF from Inkscape.",
      },
      {
        q: "Should I flip the file for iron-on vinyl?",
        a: "Iron-on is cut mirrored, but Design Space offers that option when preparing the mat. Do not also flip the file, or the design will be reversed twice.",
      },
    ],
  }),
  make({
    slug: "nettoyer-un-vecteur-avant-la-decoupe-vinyle",
    title: "Comment nettoyer un vecteur SVG avant la découpe vinyle (Cricut, Silhouette Studio)",
    metaTitle: "Nettoyer un SVG avant la découpe vinyle : la méthode pas à pas dans Inkscape — VectoFix",
    description: "Parasites, formes à fusionner, couleurs empilées, traits trop fins, nœuds, taille et format d'import : la séquence de nettoyage d'un SVG vectorisé dans Inkscape avant une découpe vinyle sur Cricut ou Silhouette.",
    date: "2026-11-02",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Pour nettoyer un SVG vectorisé avant une découpe vinyle, travaillez dans cet ordre : vérifiez d'abord que le tracé mérite d'être nettoyé, supprimez les parasites, fusionnez les formes de même couleur, retirez les parties cachées des couleurs empilées, épaississez ce qui est trop fin, allégez les nœuds avec modération, puis réglez la taille et le format d'enregistrement avant l'import dans Cricut Design Space ou Silhouette Studio. Comptez une découpe d'essai sur une chute avant la vraie. Toutes ces opérations se font avec un éditeur gratuit comme Inkscape.",
      },
      {
        type: "p",
        text: "Cet article est le pendant pratique de [SVG pour Cricut : problèmes de vectorisation courants](/vectofix/blog/svg-pour-cricut-problemes-de-vectorisation-courants), qui explique pourquoi ces défauts gâchent une découpe. Ici, on passe à l'atelier : quelles commandes utiliser, dans quel ordre, et quels pièges éviter. Les menus cités sont ceux d'Inkscape 1.x, avec leur raccourci clavier, qui ne change pas d'une langue à l'autre ; la même logique s'applique dans Illustrator ou Affinity Designer avec les outils équivalents.",
      },
      {
        type: "h2",
        text: "Le tracé mérite-t-il d'être nettoyé, ou faut-il le refaire ?",
      },
      {
        type: "p",
        text: "C'est la question à se poser avant d'ouvrir Inkscape, parce qu'aucun nettoyage ne sauve un mauvais tracé. Zoomez à 200 ou 400 % sur les bords et les détails fins. Si les contours ondulent partout, si des lettres sont fondues ou coupées en deux, si les couleurs sont mal séparées, le problème vient de la vectorisation : retracez à partir d'une source plus propre ou avec d'autres réglages, comme nous l'expliquons dans [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique).",
      },
      {
        type: "p",
        text: "Un repère simple : si vous comptez des centaines de petites taches, ne les supprimez pas à la main, retracez avec un filtre de parasites plus fort. Nos mesures sur le logo de démonstration de VectoFix donnent 2 045 formes avec le filtre à 0 contre 168 avec le filtre à 4 ; le détail est dans [comment corriger les petites formes et les artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg). Le nettoyage manuel sert à finir un bon tracé, pas à rattraper un mauvais.",
      },
      {
        type: "h2",
        text: "Comment supprimer les parasites et regrouper les formes ?",
      },
      {
        type: "h3",
        text: "Repérer et supprimer les taches",
      },
      {
        type: "p",
        text: "Ouvrez le panneau Calques et objets (Ctrl+Maj+L) pour voir combien d'objets contient le fichier. Si chaque couleur est déjà un seul chemin, les taches sont collées à leurs voisines dans ce chemin : sélectionnez-le et séparez-le en morceaux. Attention au choix de la commande. Chemin > Séparer (Break Apart, Ctrl+Maj+K) transforme aussi les trous en formes pleines : l'intérieur d'un « o » ou d'un « a » devient un disque noir. Depuis Inkscape 1.2, la commande Scinder le chemin (Split Path) sépare les morceaux en conservant les trous ; préférez-la.",
      },
      {
        type: "p",
        text: "Une fois les morceaux séparés, supprimez les taches isolées en les sélectionnant au clic ou en les entourant au rectangle de sélection. Gardez les points qui ont un sens : le point d'un i, une ponctuation, un détail volontaire du dessin. Inkscape n'a pas de sélection par taille ; sur quelques dizaines de taches, la main suffit, au-delà, retracez.",
      },
      {
        type: "h3",
        text: "Fusionner par couleur",
      },
      {
        type: "p",
        text: "Pour la découpe, chaque couleur doit idéalement former un seul objet. Cliquez sur une forme, puis Édition > Sélectionner même > Couleur de remplissage : toutes les formes de cette couleur sont sélectionnées. Chemin > Union (Ctrl++) les fusionne. Les formes qui se touchent ou se chevauchent deviennent une seule pièce, sans trait de coupe à l'intérieur : c'est l'équivalent de l'outil Souder (Weld) de Design Space, mais fait une fois pour toutes dans le fichier. Répétez pour chaque couleur.",
      },
      {
        type: "h2",
        text: "Comment gérer les couleurs empilées ?",
      },
      {
        type: "p",
        text: "Beaucoup de vectoriseurs empilent les couleurs : un grand fond, puis une forme par-dessus. À l'écran, c'est parfait ; à la découpe, chaque couleur est coupée en entier, y compris la partie masquée, et les couches de vinyle se chevauchent au lieu de s'emboîter. Il faut donc creuser chaque couleur du dessous là où une autre la recouvre.",
      },
      {
        type: "ul",
        items: [
          "Sélectionnez la forme du dessus et dupliquez-la (Ctrl+D), car l'opération suivante consomme l'objet du dessus.",
          "Ajoutez la forme du dessous à la sélection (Maj+clic).",
          "Chemin > Différence (Ctrl+-) : la copie du dessus est soustraite de la forme du dessous, qui se retrouve évidée exactement à l'emplacement de l'autre couleur.",
          "Répétez pour chaque paire de couleurs superposées, du fond vers le premier plan.",
        ],
      },
      {
        type: "p",
        text: "Pour un vinyle superposé volontairement, où l'on colle une couleur sur l'autre pour éviter les jours entre les couches, on garde au contraire un léger recouvrement : dans ce cas, évidez la couleur du dessous puis dilatez légèrement la forme du dessus, comme décrit à l'étape suivante. Dans tous les cas, décidez avant de découper comment les couches s'empileront.",
      },
      {
        type: "h2",
        text: "Comment épaissir les parties trop fines ?",
      },
      {
        type: "p",
        text: "Un trait trop fin se déchire sous la lame ou se soulève à l'échenillage. Le MakerLab de l'université de Binghamton donne dans ses [consignes de découpe vinyle](https://www.binghamton.edu/libraries/about/locations/makerlab/services/vinyl-cutting/) un repère d'environ 0,5 mm pour l'épaisseur minimale d'un trait, et conseille un texte de 10 points ou plus pour un échenillage confortable. C'est un ordre de grandeur, pas une règle : le seuil réel dépend du vinyle, de la lame et de la pression. Mesurez vos parties les plus fines à la taille finale, pas à l'écran.",
      },
      {
        type: "p",
        text: "Trois façons d'épaissir dans Inkscape :",
      },
      {
        type: "ul",
        items: [
          "Chemin > Dilater (Outset, Ctrl+)) élargit toute la forme d'un pas fixe, réglable dans les préférences (Comportement > Pas, 2 px par défaut). Rapide, mais il épaissit tout, y compris ce qui était déjà assez épais, et il arrondit les angles vifs.",
          "Chemin > Offset dynamique (Ctrl+J) ajoute une poignée que l'on tire pour régler l'épaisseur à vue. Convertissez ensuite en chemin (Chemin > Objet en chemin, Ctrl+Maj+C) avant l'export.",
          "Ajoutez un contour de la même couleur que le remplissage, puis Chemin > Contour en chemin (Ctrl+Alt+C) et une union avec la forme : la méthode la plus précise pour épaissir un dessin au trait.",
        ],
      },
      {
        type: "p",
        text: "Si un détail reste trop fin même épaissi, la meilleure correction est souvent de le supprimer ou d'agrandir le motif. Un logo découpé à 5 cm de large n'a pas les mêmes contraintes qu'à 20 cm.",
      },
      {
        type: "h2",
        text: "Faut-il réduire le nombre de nœuds ?",
      },
      {
        type: "p",
        text: "Un contour chargé de nœuds fait faire à la lame une multitude de micro-changements de direction, ce qui peut accrocher les matières fines ; nous l'expliquons dans [pourquoi trop de nœuds posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe). Chemin > Simplifier (Ctrl+L) en retire, mais à manier avec prudence : un passage suffit en général, et chaque passage supplémentaire arrondit un peu plus les angles et déforme les lettres. Après simplification, superposez la forme à une copie d'origine pour vérifier que les contours n'ont pas bougé.",
      },
      {
        type: "p",
        text: "Le plus efficace reste de produire un tracé léger dès la vectorisation, en mode courbes plutôt que polygones, plutôt que de simplifier après coup.",
      },
      {
        type: "h2",
        text: "Comment préparer le fichier pour Design Space ou Silhouette Studio ?",
      },
      {
        type: "ul",
        items: [
          "Réglez la taille en millimètres. Dans Fichier > Propriétés du document (Ctrl+Maj+D), choisissez les millimètres comme unité et donnez au document la taille finale du motif. Après l'import, vérifiez une cote : un SVG peut arriver à une autre échelle selon les unités déclarées.",
          "Enregistrez en SVG simple. Fichier > Enregistrer une copie, format « SVG simple » (Plain SVG) : les métadonnées propres à Inkscape disparaissent, ce qui évite des surprises à l'import.",
          "Silhouette Studio : l'édition gratuite (Basic) n'importe pas les SVG, il faut l'édition Designer ou supérieure. Sinon, exportez en DXF depuis Inkscape (format Desktop Cutting Plotter, DXF R14), que l'édition Basic accepte. Le DXF ne garde pas les couleurs : séparez-les en un fichier par couleur.",
          "Ajoutez un cadre d'échenillage si le motif a beaucoup de petites pièces : un rectangle sans remplissage, avec contour, un peu plus grand que le dessin, qui se découpe avec lui et se pèle d'un geste.",
          "Pensez au miroir pour le flex thermocollant : il se découpe à l'envers, côté adhésif vers le haut. Design Space propose l'option sur l'écran de préparation du tapis ; ne retournez pas le fichier vous-même en plus.",
        ],
      },
      {
        type: "p",
        text: "Enfin, découpez une petite version sur une chute de la matière prévue : la lame suit-elle les courbes sans accrocher, les parties fines survivent-elles à l'échenillage, la taille est-elle la bonne ? Pour la découpe laser, les contrôles diffèrent un peu (tracés fermés, doublons) : voyez notre [checklist avant la découpe laser](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser).",
      },
      {
        type: "h2",
        text: "Où VectoFix intervient-il dans ce nettoyage ?",
      },
      {
        type: "p",
        text: "Au tout début, à l'étape « le tracé mérite-t-il d'être nettoyé ? ». VectoFix vectorise votre image et mesure où le résultat s'écarte de l'original : la vue « Carte des dégradations » colore les zones abîmées, et un score de fidélité sur 100 s'affiche avec le nombre de nœuds. Quand une lettre fine est coupée ou qu'un contour ondule, vous repeignez la zone au pinceau et elle se retrace seule, sans tout recommencer. Le filtre de parasites et le mode courbes produisent un tracé déjà allégé avant d'arriver dans Inkscape.",
      },
      {
        type: "p",
        text: "Ce que VectoFix ne fait pas : il n'épaissit pas les traits, ne fusionne pas les formes, n'évide pas les couleurs empilées et ne règle pas le miroir. Ces étapes restent à faire dans Inkscape ou dans le logiciel de la machine. Notre page [nettoyer un SVG pour la découpe laser et Cricut](/vectofix/decoupe-laser-cricut) résume ce qu'il apporte pour ces usages.",
      },
      {
        type: "h2",
        text: "Conclusion : un tracé propre, puis six gestes",
      },
      {
        type: "p",
        text: "Un SVG vectorisé est un brouillon de découpe. Vérifiez d'abord qu'il est bon, puis supprimez les taches, fusionnez par couleur, évidez les couleurs empilées, épaississez le trop fin, allégez les nœuds sans déformer, réglez taille et format, et testez sur une chute. Vingt minutes dans Inkscape évitent un rouleau de vinyle gâché. [VectoFix](/vectofix) fonctionne hors ligne sur Windows ; il offre 3 exports en pleine résolution pour l'essayer, puis la version Pro coûte 39 € en achat unique.",
      },
      { type: "p", text: "Pour réduire le nettoyage en amont, dès la vectorisation du logo (fusion des couleurs, filtre de parasites), voyez [logo pour la découpe vinyle : vectoriser pour couper](/blog/logo-pour-decoupe-vinyle-cricut)." },
      {
        type: "p",
        text: "Si le même logo doit aussi être brodé, les exigences changent : largeur minimale des traits, taille du texte, nombre de couleurs. Voyez [préparer un SVG pour la broderie](/vectofix/blog/preparer-un-svg-pour-la-broderie-eviter-les-micro-formes)."
      },
    ],
    faq: [
      {
        q: "Quel logiciel gratuit utiliser pour nettoyer un SVG avant la découpe vinyle ?",
        a: "Inkscape, gratuit et open source, fait tout le nécessaire : union, différence, dilatation, offset, simplification et enregistrement en SVG simple ou en DXF.",
      },
      {
        q: "Pourquoi l'intérieur de mes lettres devient-il noir après avoir séparé un chemin ?",
        a: "La commande Séparer (Break Apart) transforme les trous en formes pleines. Depuis Inkscape 1.2, utilisez Scinder le chemin (Split Path), qui conserve les trous.",
      },
      {
        q: "Quelle épaisseur minimale pour un trait en vinyle ?",
        a: "Environ 0,5 mm est un repère souvent donné, mais le seuil réel dépend du vinyle, de la lame et de la pression : mesurez à la taille finale et testez sur une chute.",
      },
      {
        q: "Mon SVG ne s'ouvre pas dans Silhouette Studio, pourquoi ?",
        a: "L'édition gratuite de Silhouette Studio n'importe pas les SVG. Il faut l'édition Designer ou supérieure, ou exporter un DXF depuis Inkscape.",
      },
      {
        q: "Faut-il retourner le fichier pour du flex thermocollant ?",
        a: "Le flex se découpe en miroir, mais Design Space propose l'option au moment de préparer le tapis. Ne retournez pas le fichier en plus, sinon le motif sera inversé deux fois.",
      },
    ],
  }),
  make({
    slug: "how-to-fix-jagged-edges-after-image-vectorization",
    title: "How to Fix Jagged Edges After Image Vectorization",
    metaTitle: "Jagged SVG Edges After Vectorizing? How to Fix Them — VectoFix",
    description: "Stair-steps and wobbly outlines in your SVG? We traced the same logo from three sources: one JPG gave 6,143 nodes, a clean PNG 389. See what to fix first, and what doesn't help.",
    image: {
      src: "/images/blog/vectofix-jagged-edges-en.jpg",
      alt: "The same logo detail traced from a 150-pixel PNG (97 nodes), a heavily compressed 600-pixel JPG (6,143 nodes) and a 1,200-pixel PNG (389 nodes): the small PNG bends the diagonal, the JPG turns it into a staircase, the large PNG follows the shape"
    },
    date: "2026-11-06",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Jagged edges in an SVG usually come from the starting image: too small or too compressed, and the tracer faithfully follows its defects. Go back to the biggest, cleanest source you can find, trace with curves, leave the corner threshold at its default, then repair the stubborn zones locally instead of changing everything."
      },
      {
        type: "p",
        text: "You zoom in on the result and the edges look like staircases or wobble along what should be a smooth line. It is one of the most common complaints after tracing. Rather than list tips, we measured the effect of each cause on the same logo. For the overview, see [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization)."
      },
      {
        type: "h2",
        text: "Where do jagged edges come from?"
      },
      {
        type: "ul",
        items: [
          "A low-resolution source. If the original shows stair-steps, the tracer has to guess the real shape from very few pixels.",
          "JPG compression. Blocky artefacts around edges are traced as real wobbles.",
          "Polygon mode. Tracing with straight segments instead of curves gives faceted edges by definition.",
          "Anti-aliasing fringes. Edge pixels in an in-between color create a thin zone the trace can follow as a ragged outline.",
          "An extreme corner threshold. It decides at what angle a turn becomes a corner: set badly, it damages corners or curves."
        ]
      },
      {
        type: "h2",
        text: "What do the measurements say about the source?"
      },
      {
        type: "p",
        text: "We traced the site's demo logo with VectoFix's Flat preset, starting from different versions of the same image. The gap is the average difference between the rendered SVG and the original logo, on a scale of 0 to 255: the lower, the more faithful the trace. This is a single logo, so read it as an order of magnitude."
      },
      {
        type: "ul",
        items: [
          "100-pixel-wide PNG: gap 2.81, 105 nodes.",
          "300-pixel PNG: gap 1.14, 160 nodes.",
          "600-pixel PNG: gap 0.65, 248 nodes.",
          "1,200-pixel PNG: gap 0.41, 389 nodes.",
          "600-pixel JPG, light compression: gap 1.72, 1,639 nodes, 140 shapes.",
          "600-pixel JPG, heavy compression: gap 4.72, 6,143 nodes, 452 shapes."
        ]
      },
      {
        type: "p",
        text: "Two lessons. Making the source twelve times bigger cuts the gap by a factor of seven: it is the strongest lever, and it costs nothing if you have the file. Compression, for its part, is worse than small size. At 600 pixels, the PNG gives 5 shapes and 248 nodes; the heavily compressed JPG gives 452 and 6,143, with a result less faithful than the 100-pixel PNG."
      },
      {
        type: "p",
        text: "What if you only have a small image? Enlarging it in a photo editor is not enough. Our 150-pixel PNG, enlarged four times by interpolation before tracing, gave a gap of 2.26 against 1.90 without enlarging, and 3,302 nodes against 97. Enlarging adds no information, it multiplies the in-between edge pixels. Look instead for the original file from whoever created the logo."
      },
      {
        type: "h2",
        text: "Which settings really make a difference?"
      },
      {
        type: "p",
        text: "The first setting to check is the mode. Choose Curves rather than Polygons: in polygon mode, the same 600-pixel PNG gives 180 nodes and no curves at all, so facets show when zoomed, even if the measured gap stays close (0.72). This mode is only justified for intentionally angular artwork."
      },
      {
        type: "p",
        text: "The corner threshold has less effect than people think. On the 600-pixel PNG, moving it from 20 to 90 changes almost nothing: between 245 and 259 nodes, gap of 0.65 to 0.67. Beyond that, corners stop being read as corners and the result degrades: at 120 the gap doubles (1.21) and nodes climb to 329. Conversely, dropping it to 20 on a small 150-pixel PNG removed nodes (81 against 97) but also hurt fidelity (2.44 against 1.90). So leave the default, 60, and do not look there for a cure for a jagged edge."
      },
      {
        type: "p",
        text: "That leaves the speckle filter: it removes the small specks created by compression, as explained in our article on [tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg). Change one setting at a time and look at the result, or you will not know which one did the work."
      },
      {
        type: "h2",
        text: "How do you smooth a single bad edge?"
      },
      {
        type: "p",
        text: "If only a few edges are rough, re-tracing the whole image costs more than it gives: you risk damaging what was fine. Better to treat those zones alone. In VectoFix, you paint over the damaged edge; the zone is enlarged, re-traced with fine settings, then merged back into the SVG. The Damage map shows where the trace strays furthest from the image."
      },
      {
        type: "p",
        text: "Each repair adds nodes. On our three test images, Faithful mode gains an average of 68% fidelity in the painted zones for 21% more nodes across the file, and Light mode 62% for 13%. If the file is going to a cutting machine, keep an eye on that counter, as explained in [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines)."
      },
      {
        type: "p",
        text: "One limit to know: VectoFix re-traces from your image, it does not invent a shape the pixels no longer contain. It does not edit paths node by node either. On a source that is truly too poor, smoothing by hand in a vector editor remains necessary: in Inkscape, Path > Simplify (Ctrl+L) softens a curve, at the cost of corners that are sometimes rounded."
      },
      {
        type: "h2",
        text: "Does smoother mean lighter?"
      },
      {
        type: "p",
        text: "No. Our measurements even show the opposite on good sources: the most faithful trace, from the 1,200-pixel PNG, has 389 nodes against 105 for the 100-pixel one, because it follows the real details better. The file to avoid is the compressed JPG, both heavy and poor. So look at fidelity and node count together, and stop when the edge is smooth enough for the final use: a sign or a large-format print demands more than a small web icon."
      },
      {
        type: "h2",
        text: "How do you check the result?"
      },
      {
        type: "ul",
        items: [
          "Zoom to 400% or more on the worst edges, and flick between the result and the original.",
          "The outline should follow the intended shape, not the pixel staircase.",
          "Real corners must stay sharp: too much smoothing rounds them.",
          "Check long curves, where wobbles show the most.",
          "Look at the file at its working size: a defect visible at 800% may be invisible on a business card."
        ]
      },
      {
        type: "h2",
        text: "Conclusion: smooth the cause, not the symptom"
      },
      {
        type: "p",
        text: "Fix the source first, then check the trace mode, then treat the stubborn zones. Do not spend your time on the corner threshold. [VectoFix](/vectofix/en) offers 3 full-resolution exports to try on your own files, and Pro is a one-time €39. If the problem goes beyond a few edges, see [how to fix a bad vectorization without starting over](/vectofix/blog/how-to-fix-a-bad-vectorization-without-starting-over)."
      },
      {
        type: "p",
        text: "Going further: when the source is a very small logo, jagged corners are partly missing information, which we measured in [vectorizing a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)."
      },
      { type: "p", text: "Related reading: a wobble invisible on screen can reach several millimetres on a banner, as our measurement shows in [how to convert a logo from PNG to SVG for large-format print](/vectofix/blog/how-to-convert-a-logo-from-png-to-svg-for-high-end-print)." },
      { type: "p", text: "Related reading: [how to fix a vectorized logo](/vectofix/blog/how-to-fix-a-vectorized-logo), with measurements on global settings and local repair." },
    ],
    faq: [
      {
        q: "Why does my SVG have stair-stepped edges?",
        a: "Usually because the source image is small or compressed, or because the trace used polygons. On our test logo, the source had far more effect than the settings."
      },
      {
        q: "Should I change the corner threshold?",
        a: "Rarely. Between 20 and 90 it changed almost nothing on our 600-pixel PNG, and above 120 the result degraded. Leave the default unless you have a specific need."
      },
      {
        q: "Does enlarging the image before tracing help?",
        a: "Not with plain interpolation: in our test the result was less faithful and much heavier. It is better to find the original file."
      },
      {
        q: "Can I smooth only part of an SVG?",
        a: "Yes, by re-tracing only the rough zones, which is what the VectoFix brush does. The rest of the file does not move."
      },
      {
        q: "Does smoother mean a lighter file?",
        a: "Not necessarily. Look at fidelity and node count together."
      }
    ]
  }),
  make({
    slug: "corriger-les-bords-creneles-apres-vectorisation",
    title: "Comment corriger les bords crénelés après une vectorisation d'image",
    metaTitle: "Bords crénelés après vectorisation : causes et corrections — VectoFix",
    description: "Escaliers, bords tremblants, dents de scie : d'où vient le crénelage d'un SVG, ce que nos mesures disent de la source et des réglages, et comment corriger sans perdre la forme.",
    image: {
      src: "/images/blog/vectofix-bords-creneles-fr.jpg",
      alt: "Le même détail d'un logo tracé depuis un PNG de 150 pixels (97 nœuds), un JPG très compressé de 600 pixels (6 143 nœuds) et un PNG de 1 200 pixels (389 nœuds) : le petit PNG déforme la diagonale, le JPG la transforme en escalier, le grand PNG suit la forme"
    },
    date: "2026-11-06",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Les bords crénelés d'un SVG viennent le plus souvent de l'image de départ : trop petite ou trop compressée, le vectoriseur suit fidèlement ses défauts. Repartez de la source la plus grande et la plus propre possible, vectorisez en courbes, laissez le seuil d'angle à sa valeur par défaut, puis réparez localement les zones qui résistent plutôt que de tout changer."
      },
      {
        type: "p",
        text: "Vous zoomez sur le résultat, et les bords ressemblent à des escaliers ou tremblent le long de ce qui devrait être une ligne lisse. C'est l'une des plaintes les plus courantes après une vectorisation. Plutôt que d'énumérer des conseils, nous avons mesuré l'effet de chaque cause sur un même logo. Pour une vue d'ensemble, voyez [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique)."
      },
      {
        type: "h2",
        text: "D'où viennent les bords crénelés ?"
      },
      {
        type: "ul",
        items: [
          "Une source basse résolution. Si l'original montre des marches d'escalier, le vectoriseur doit deviner la vraie forme à partir de très peu de pixels.",
          "La compression JPG. Les artefacts en blocs autour des bords sont tracés comme de vraies ondulations.",
          "Le mode polygones. Tracer avec des segments droits plutôt que des courbes donne par définition des bords à facettes.",
          "Les franges d'anticrénelage. Les pixels de bord, de couleur intermédiaire, créent une fine zone que le tracé peut suivre comme un contour irrégulier.",
          "Un seuil d'angle extrême. Il décide à partir de quel angle un virage devient un coin : mal réglé, il abîme les coins ou les courbes."
        ]
      },
      {
        type: "h2",
        text: "Que disent les mesures sur la source ?"
      },
      {
        type: "p",
        text: "Nous avons tracé le logo de démonstration du site avec le préréglage Aplats de VectoFix, en partant de versions différentes de la même image. L'écart est la différence moyenne entre le SVG rendu et le logo d'origine, sur une échelle de 0 à 255 : plus il est bas, plus le tracé est fidèle. Il s'agit d'un seul logo, à lire comme un ordre de grandeur."
      },
      {
        type: "ul",
        items: [
          "PNG de 100 pixels de large : écart 2,81, 105 nœuds.",
          "PNG de 300 pixels : écart 1,14, 160 nœuds.",
          "PNG de 600 pixels : écart 0,65, 248 nœuds.",
          "PNG de 1 200 pixels : écart 0,41, 389 nœuds.",
          "JPG de 600 pixels, compression légère : écart 1,72, 1 639 nœuds, 140 formes.",
          "JPG de 600 pixels, compression forte : écart 4,72, 6 143 nœuds, 452 formes."
        ]
      },
      {
        type: "p",
        text: "Deux enseignements. Multiplier la taille de la source par douze divise l'écart par sept : c'est le levier le plus puissant, et il ne coûte rien si vous avez le fichier. La compression, elle, est pire que la petite taille. À 600 pixels, le PNG donne 5 formes et 248 nœuds ; le JPG très compressé en donne 452 et 6 143, avec un résultat moins fidèle que le PNG de 100 pixels."
      },
      {
        type: "p",
        text: "Et si vous n'avez qu'une petite image ? L'agrandir dans un logiciel de retouche ne suffit pas. Notre PNG de 150 pixels, agrandi quatre fois par interpolation avant le tracé, a donné un écart de 2,26 contre 1,90 sans agrandissement, et 3 302 nœuds contre 97. L'agrandissement n'ajoute pas d'information, il multiplie les pixels de bord intermédiaires. Cherchez plutôt le fichier d'origine auprès de la personne qui a créé le logo."
      },
      {
        type: "h2",
        text: "Quels réglages changent vraiment quelque chose ?"
      },
      {
        type: "p",
        text: "Le premier réglage à vérifier est le mode. Choisissez Courbes plutôt que Polygones : en mode polygones, le même PNG de 600 pixels donne 180 nœuds et aucune courbe, donc des facettes visibles au zoom, même si l'écart mesuré reste proche (0,72). Ce mode ne se justifie que pour un dessin volontairement anguleux."
      },
      {
        type: "p",
        text: "Le seuil d'angle, lui, a moins d'effet qu'on ne le croit. Sur le PNG de 600 pixels, le faire varier de 20 à 90 ne change presque rien : entre 245 et 259 nœuds, écart de 0,65 à 0,67. Au-delà, les coins cessent d'être lus comme des coins et le résultat se dégrade : à 120, l'écart double (1,21) et les nœuds montent à 329. À l'inverse, le descendre à 20 sur un petit PNG de 150 pixels a enlevé des nœuds (81 contre 97), mais a aussi dégradé la fidélité (2,44 contre 1,90). Laissez donc la valeur par défaut, 60, et ne cherchez pas là le remède à un bord crénelé."
      },
      {
        type: "p",
        text: "Reste le filtre de parasites : il retire les petites taches créées par la compression, comme l'explique notre article sur [les petites formes et artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg). Changez un réglage à la fois et regardez le résultat, sinon vous ne saurez pas lequel a joué."
      },
      {
        type: "h2",
        text: "Comment lisser un seul mauvais bord ?"
      },
      {
        type: "p",
        text: "Si seuls quelques bords sont rugueux, retracer toute l'image coûte plus qu'elle ne rapporte : vous risquez d'abîmer ce qui était bon. Mieux vaut traiter ces zones seules. Dans VectoFix, vous peignez sur le bord abîmé ; la zone est agrandie, retracée avec des réglages fins, puis refusionnée dans le SVG. La Carte des dégradations montre où le tracé s'écarte le plus de l'image."
      },
      {
        type: "p",
        text: "Chaque réparation ajoute des nœuds. Sur nos trois images de test, le mode Fidèle gagne en moyenne 68 % de fidélité dans les zones peintes pour 21 % de nœuds en plus sur le fichier, et le mode Léger 62 % pour 13 %. Si le fichier part vers une machine de découpe, gardez un œil sur ce compteur, comme l'explique [pourquoi trop de nœuds posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe)."
      },
      {
        type: "p",
        text: "Une limite à connaître : VectoFix retrace à partir de votre image, il n'invente pas la forme que les pixels ne contiennent plus. Il ne modifie pas non plus les tracés nœud par nœud. Sur une source vraiment trop pauvre, le lissage à la main dans un éditeur vectoriel reste nécessaire : dans Inkscape, Chemin > Simplifier (Ctrl+L) adoucit une courbe, au prix de coins parfois arrondis."
      },
      {
        type: "h2",
        text: "Plus lisse veut-il dire plus léger ?"
      },
      {
        type: "p",
        text: "Non. Nos mesures montrent même le contraire sur les bonnes sources : le tracé le plus fidèle, depuis le PNG de 1 200 pixels, compte 389 nœuds contre 105 pour celui de 100 pixels, parce qu'il suit mieux les détails réels. Le vrai fichier à éviter est le JPG compressé, à la fois lourd et mauvais. Regardez donc ensemble la fidélité et le nombre de nœuds, et arrêtez-vous quand le bord est assez lisse pour l'usage final : une enseigne ou une impression en grand format exigent plus qu'une petite icône web."
      },
      {
        type: "h2",
        text: "Comment vérifier le résultat ?"
      },
      {
        type: "ul",
        items: [
          "Zoomez à 400 % ou plus sur les pires bords, et comparez à l'original en alternant entre les deux.",
          "Le contour doit suivre la forme voulue, pas l'escalier de pixels.",
          "Les vrais coins doivent rester nets : un lissage trop fort les arrondit.",
          "Contrôlez les courbes longues, où les ondulations se voient le plus.",
          "Regardez le fichier à sa taille d'usage : un défaut visible à 800 % peut être invisible sur une carte de visite."
        ]
      },
      {
        type: "h2",
        text: "Conclusion : lisser la cause, pas le symptôme"
      },
      {
        type: "p",
        text: "Corrigez d'abord la source, vérifiez ensuite le mode de tracé, puis traitez les zones récalcitrantes. Ne passez pas votre temps sur le seuil d'angle. [VectoFix](/vectofix) offre 3 exports en pleine résolution pour essayer sur vos propres fichiers, et Pro est un achat unique de 39 €. Si le problème dépasse quelques bords, voyez [comment réparer une mauvaise vectorisation sans tout recommencer](/vectofix/blog/comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer)."
      },
      {
        type: "p",
        text: "Pour aller plus loin : quand la source est un tout petit logo, une partie des coins crénelés vient de l'information absente, ce que nous avons mesuré dans [vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)."
      },
      { type: "p", text: "À lire aussi : une ondulation invisible à l'écran peut atteindre plusieurs millimètres sur une bâche, comme le montre notre mesure dans [convertir un logo PNG en SVG pour l'impression grand format](/vectofix/blog/convertir-un-logo-png-en-svg-pour-l-impression-grand-format)." },
      { type: "p", text: "À lire aussi : [comment corriger un logo vectorisé](/vectofix/blog/corriger-un-logo-vectorise), avec des mesures sur les réglages globaux et la réparation locale." },
    ],
    faq: [
      {
        q: "Pourquoi mon SVG a-t-il des bords en escalier ?",
        a: "Le plus souvent parce que l'image source est petite ou compressée, ou parce que le tracé a utilisé des polygones. Sur notre logo de test, la source avait bien plus d'effet que les réglages."
      },
      {
        q: "Faut-il changer le seuil d'angle ?",
        a: "Rarement. Entre 20 et 90, il n'a presque rien changé sur notre PNG de 600 pixels, et au-delà de 120 le résultat s'est dégradé. Laissez la valeur par défaut, sauf besoin précis."
      },
      {
        q: "Agrandir l'image avant de la vectoriser aide-t-il ?",
        a: "Pas avec une simple interpolation : sur notre test, le résultat était moins fidèle et bien plus lourd. Il vaut mieux retrouver le fichier d'origine."
      },
      {
        q: "Peut-on lisser seulement une partie d'un SVG ?",
        a: "Oui, en retraçant uniquement les zones rugueuses, ce que fait le pinceau de VectoFix. Le reste du fichier ne bouge pas."
      },
      {
        q: "Plus lisse veut-il dire fichier plus léger ?",
        a: "Pas forcément. Regardez ensemble la fidélité et le nombre de nœuds."
      }
    ]
  }),
  make({
    slug: "preparing-an-svg-for-embroidery-avoiding-micro-shapes",
    title: "Preparing an SVG for Embroidery: Avoiding Micro-Shapes and Overly Fine Details",
    metaTitle: "Preparing an SVG for Embroidery: Avoid Micro-Shapes — VectoFix",
    description: "Why micro-shapes, hairlines and stray colours cause trouble in embroidery, what we measured on a real trace, and how to simplify a logo before it is digitised.",
    image: {
      src: "/images/blog/vectofix-svg-embroidery-en.jpg",
      alt: "The same logo embroidered 8 cm wide: traced from a sharp 1,200-pixel PNG it has 3 areas and none too thin; traced from a compressed 600-pixel JPG it has 682 areas, 678 of them narrower than 1.27 mm, shown in red along the edges"
    },
    date: "2026-11-12",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "To prepare an SVG for embroidery, simplify it before it is digitised: remove micro-shapes and specks, merge near-identical colours, make every stroke at least as wide as a thread can follow, and enlarge small text. The surest way to get there is to trace from the cleanest, largest source you have. A thread has a physical width: a detail finer than that cannot be stitched, however crisp it looks on screen."
      },
      {
        type: "p",
        text: "Embroidery turns a vector into stitches, and a thread is very thick compared with a pixel. A traced logo full of specks and slivers gives the digitiser, the person or software that turns the design into a stitch file, hundreds of shapes to clean up or delete. We measured this on a real trace. This article is general guidance and not specific to any embroidery software: your digitiser or your software's documentation has the exact limits for your machine and fabric. For a broader checklist after tracing, see [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization)."
      },
      {
        type: "h2",
        text: "Why is embroidery different from printing or cutting?"
      },
      {
        type: "p",
        text: "A printer can place a tiny dot, and a cutting machine can follow a very thin line. A needle and thread cannot: the thread has a width, and stitches need room. A shape narrower than the thread cannot be filled, and a very small shape becomes a knot of overlapping stitches or simply disappears."
      },
      {
        type: "p",
        text: "Embroidery suppliers publish minimums. [Custom Ink](https://www.customink.com/help_center/embroidery-design-tips), for example, recommends text at least 0.25 inch high (about 6.35 mm) and lines at least 0.05 inch thick (about 1.27 mm), and states that gradients and halftones cannot be embroidered. Other shops quote slightly different figures, so treat them as orders of magnitude, not as a standard. Remember too that an SVG is not what the machine reads: the design must be digitised into a stitch file, and everything you simplify beforehand is work the digitiser does not have to guess."
      },
      {
        type: "h2",
        text: "What did we measure?"
      },
      {
        type: "p",
        text: "We took our demo logo, which has three colours and three shapes, and traced it with VectoFix's Flat preset from two sources: a sharp 1,200-pixel PNG, and the same logo as a 600-pixel JPG saved at very high compression, the kind of file you get from a website or a messaging app. We then scaled each result to 8 cm wide, a size chosen for the example, and counted the visible areas once the layers are stacked, along with those narrower than 1.27 mm at their widest point."
      },
      {
        type: "ul",
        items: [
          "Original vector logo: 3 shapes, 3 colours, no area too thin.",
          "Traced from the sharp PNG: 4 paths, 3 colours, 3 visible areas, none too thin.",
          "Traced from the JPG with the speckle filter at 0: 2,045 paths, 1,360 visible areas, 1,356 of them too thin.",
          "Traced from the JPG with the Flat preset (filter 4): 168 paths, 682 visible areas, 678 of them too thin.",
          "Traced from the JPG with the filter at 8 and colour merging at 40: 18 paths, 225 visible areas, 221 of them too thin."
        ]
      },
      {
        type: "p",
        text: "Two lessons. The settings help a lot: going from filter 0 to filter 8 with stronger colour merging removes most paths. But they do not rescue a poor source: more than two hundred slivers remain along the edges, where compression created fringes of slightly different colour. From the clean source, there is nothing to clean up at all."
      },
      {
        type: "h2",
        text: "Which defects hurt most in embroidery?"
      },
      {
        type: "ul",
        items: [
          "Micro-shapes and specks. Each one is an isolated area to stitch, with a jump of thread to reach it, or a shape the digitiser has to delete by hand.",
          "Edge fringes. Thin bands of a nearly identical colour around each shape, typical of a compressed JPG. They are too narrow to stitch and blur the outline.",
          "Too many colours. Each colour is potentially a thread change. Our JPG trace produced over a hundred slightly different fills for a logo that really has three.",
          "Hairlines. Strokes finer than a thread cannot be rendered cleanly: they need to be thickened or removed.",
          "Rough edges. Wobble in the outline shows in the direction of the stitches. See [how to fix jagged edges after vectorization](/vectofix/blog/how-to-fix-jagged-edges-after-image-vectorization)."
        ]
      },
      {
        type: "h2",
        text: "How do you simplify the artwork before digitising?"
      },
      {
        type: "ul",
        items: [
          "Start from the best source. Ask for the original file of the logo rather than a capture or an image pulled from a website. It is the step that had the most effect in our measurements.",
          "Raise the speckle filter to remove specks, as explained in [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg).",
          "Raise colour merging until you are back to the real colours of the logo, no more: merging too far can fuse two genuine colours.",
          "Thicken fine strokes to a width a thread can follow, or turn them into filled shapes; remove details that will be smaller than a few millimetres at the final size.",
          "Check the node count of the result; dense paths complicate every later step, as [why too many SVG nodes are a problem](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines) explains."
        ]
      },
      {
        type: "h3",
        text: "What about small text?"
      },
      {
        type: "p",
        text: "Small lettering is the classic problem: at small sizes, the holes in letters and the thin strokes close up. Increase the text size, choose a bolder font without fine serifs, or simplify the lettering. Then think in millimetres at the real size: a word that looks fine on a 1,000-pixel preview may end up 3 mm high on a chest logo, well below the minimums suppliers recommend."
      },
      {
        type: "h2",
        text: "What can VectoFix do, and what can it not do?"
      },
      {
        type: "p",
        text: "VectoFix improves the trace itself. Its Damage map shows where the SVG departs from your image, the brush re-traces a damaged area without touching the rest, and the fidelity score and node count tell you whether a correction has improved or worsened the file. The speckle filter and colour merging settings are the ones we used above."
      },
      {
        type: "p",
        text: "It does not digitise embroidery. It does not create stitch files, choose stitch types, set density or reduce colours to a thread chart: all of that happens in your embroidery software or with your digitiser. It also does not measure the width of each shape in millimetres; our counts above come from a separate measurement script."
      },
      {
        type: "h2",
        text: "What should you check before sending the file to a digitiser?"
      },
      {
        type: "ul",
        items: [
          "The real size: give the final width in centimetres, and check your smallest text and finest stroke at that size.",
          "The colour count: it should match the colours you want embroidered, not a hundred nuances.",
          "No specks: zoom in on the edges and on the background, where isolated shapes hide.",
          "No gradients, shadows or halftones: they cannot be stitched as such.",
          "Fidelity: the result must still look like your logo; the checklist in [how to fix an SVG before sending it to a laser cutter](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter) applies here too."
        ]
      },
      {
        type: "h2",
        text: "Conclusion: design for the thread"
      },
      {
        type: "p",
        text: "Simplify before you digitise. A clean, bold logo with few colours stitches better than a faithful but fussy trace, and the cleanest trace starts from the cleanest source. [VectoFix](/vectofix/en) offers 3 full-resolution exports to try it on your own files, and Pro is a one-time €39 purchase. If your files are also used for vinyl cutting, see [how to clean up a vector before vinyl cutting](/vectofix/blog/how-to-clean-up-a-vector-before-vinyl-cutting). To start from the logo rather than the SVG, and see what a soft shadow does to the number of colors, read [logo for embroidery: preparing a simple vector file](/blog/logo-for-embroidery)."
      },
      { type: "p", text: "Related reading: [how to check an SVG before production](/vectofix/blog/how-to-check-an-svg-before-production), where we test four checks against ten planted defects." },
    ],
    faq: [
      {
        q: "Why do micro-shapes cause problems in embroidery?",
        a: "A thread has a physical width: a shape smaller or narrower than that cannot be filled. It becomes a knot of stitches, a needless thread jump, or a shape the digitiser has to delete."
      },
      {
        q: "What minimum sizes should I aim for?",
        a: "As an order of magnitude, Custom Ink recommends text at least 6.35 mm high and lines at least 1.27 mm thick. Ask your digitiser for the limits of your machine and fabric."
      },
      {
        q: "Should I reduce colours for embroidery?",
        a: "Yes, back to the real colours of the logo. Each colour can mean a thread change, and a compressed JPG easily produces dozens of near-identical shades."
      },
      {
        q: "Can settings fix a trace made from a bad image?",
        a: "Partly. In our test, a stronger speckle filter and colour merging cut paths from 2,045 to 18, but more than two hundred slivers remained. A clean source left none."
      },
      {
        q: "Does VectoFix digitise for embroidery?",
        a: "No. It improves the SVG; digitising into a stitch file is done in your embroidery software or by a digitiser."
      }
    ]
  }),
  make({
    slug: "preparer-un-svg-pour-la-broderie-eviter-les-micro-formes",
    title: "Préparer un SVG pour la broderie : éviter les micro-formes et les détails trop fins",
    metaTitle: "Préparer un SVG pour la broderie : éviter les micro-formes — VectoFix",
    description: "Pourquoi les micro-formes, les traits fins et les couleurs parasites posent problème en broderie, ce que nous avons mesuré sur un vrai tracé, et comment simplifier un logo avant sa numérisation.",
    image: {
      src: "/images/blog/vectofix-svg-broderie-fr.jpg",
      alt: "Le même logo brodé à 8 cm de large : tracé depuis un PNG net de 1 200 pixels, il compte 3 zones et aucune trop fine ; tracé depuis un JPG compressé de 600 pixels, il compte 682 zones, dont 678 plus étroites que 1,27 mm, en rouge le long des bords"
    },
    date: "2026-11-12",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Pour préparer un SVG à la broderie, simplifiez-le avant la numérisation : supprimez les micro-formes et les taches, fusionnez les couleurs presque identiques, donnez à chaque trait au moins la largeur qu'un fil peut suivre et agrandissez les petits textes. Le moyen le plus sûr d'y arriver est de vectoriser à partir de la source la plus propre et la plus grande possible. Un fil a une largeur physique : un détail plus fin ne peut pas être brodé, aussi net paraisse-t-il à l'écran."
      },
      {
        type: "p",
        text: "La broderie transforme un vecteur en points de couture, et un fil est très épais comparé à un pixel. Un logo vectorisé plein de taches et de liserés donne au numériseur, la personne ou le logiciel qui convertit le dessin en fichier de points, des centaines de formes à nettoyer ou à supprimer. Nous l'avons mesuré sur un vrai tracé. Cet article donne des repères généraux, pas propres à un logiciel de broderie : votre numériseur ou la documentation de votre logiciel connaissent les limites exactes de votre machine et de votre tissu. Pour une vue d'ensemble après une vectorisation, voyez [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique)."
      },
      {
        type: "h2",
        text: "En quoi la broderie diffère-t-elle de l'impression ou de la découpe ?"
      },
      {
        type: "p",
        text: "Une imprimante peut déposer un minuscule point, et une machine de découpe peut suivre un trait très fin. Une aiguille et un fil, non : le fil a une largeur, et les points ont besoin de place. Une forme plus étroite que le fil ne peut pas être remplie, et une très petite forme devient un nœud de points qui se chevauchent, ou disparaît."
      },
      {
        type: "p",
        text: "Les fournisseurs de broderie publient des minimums. [Custom Ink](https://www.customink.com/help_center/embroidery-design-tips), par exemple, recommande un texte d'au moins 0,25 pouce de haut (environ 6,35 mm) et des traits d'au moins 0,05 pouce d'épaisseur (environ 1,27 mm), et précise que les dégradés et les trames ne se brodent pas. D'autres ateliers donnent des chiffres un peu différents : prenez-les comme des ordres de grandeur, pas comme une norme. Rappelez-vous aussi qu'un SVG n'est pas ce que lit la machine : le dessin doit être numérisé en fichier de points, et tout ce que vous simplifiez avant, le numériseur n'a pas à le deviner."
      },
      {
        type: "h2",
        text: "Qu'avons-nous mesuré ?"
      },
      {
        type: "p",
        text: "Nous avons pris notre logo de démonstration, qui compte trois couleurs et trois formes, et l'avons vectorisé avec le préréglage Aplats de VectoFix à partir de deux sources : un PNG net de 1 200 pixels, et le même logo en JPG de 600 pixels enregistré avec une compression très forte, le genre de fichier qu'on récupère sur un site web ou une messagerie. Nous avons ensuite ramené chaque résultat à 8 cm de large, une taille choisie pour l'exemple, puis compté les zones visibles une fois les calques superposés, et celles qui font moins de 1,27 mm à leur endroit le plus large."
      },
      {
        type: "ul",
        items: [
          "Logo vectoriel d'origine : 3 formes, 3 couleurs, aucune zone trop fine.",
          "Tracé depuis le PNG net : 4 tracés, 3 couleurs, 3 zones visibles, aucune trop fine.",
          "Tracé depuis le JPG avec le filtre parasites à 0 : 2 045 tracés, 1 360 zones visibles, dont 1 356 trop fines.",
          "Tracé depuis le JPG avec le préréglage Aplats (filtre à 4) : 168 tracés, 682 zones visibles, dont 678 trop fines.",
          "Tracé depuis le JPG avec le filtre à 8 et la fusion des teintes à 40 : 18 tracés, 225 zones visibles, dont 221 trop fines."
        ]
      },
      {
        type: "p",
        text: "Deux leçons. Les réglages aident beaucoup : passer du filtre 0 au filtre 8 avec une fusion des teintes plus forte supprime l'essentiel des tracés. Mais ils ne sauvent pas une mauvaise source : il reste plus de deux cents liserés le long des bords, là où la compression a créé des franges de couleur légèrement différente. Depuis la source propre, il n'y a tout simplement rien à nettoyer."
      },
      {
        type: "h2",
        text: "Quels défauts nuisent le plus en broderie ?"
      },
      {
        type: "ul",
        items: [
          "Les micro-formes et les taches. Chacune est une zone isolée à broder, avec un saut de fil pour l'atteindre, ou une forme que le numériseur doit supprimer à la main.",
          "Les franges de bord. De fines bandes d'une couleur presque identique autour de chaque forme, typiques d'un JPG compressé. Elles sont trop étroites pour être brodées et brouillent le contour.",
          "Trop de couleurs. Chaque couleur est potentiellement un changement de fil. Notre tracé depuis le JPG a produit plus d'une centaine de remplissages légèrement différents pour un logo qui en compte réellement trois.",
          "Les traits très fins. Un trait plus fin qu'un fil ne se rend pas proprement : il faut l'épaissir ou le supprimer.",
          "Les bords rugueux. Les ondulations du contour se voient dans le sens des points. Voyez [comment corriger les bords crénelés après une vectorisation](/vectofix/blog/corriger-les-bords-creneles-apres-vectorisation)."
        ]
      },
      {
        type: "h2",
        text: "Comment simplifier le dessin avant la numérisation ?"
      },
      {
        type: "ul",
        items: [
          "Partez de la meilleure source. Demandez le fichier d'origine du logo plutôt qu'une capture ou une image récupérée sur un site. C'est l'étape qui a eu le plus d'effet dans nos mesures.",
          "Montez le filtre parasites pour supprimer les taches, comme expliqué dans [comment corriger les petites formes et les artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg).",
          "Montez la fusion des teintes jusqu'à retrouver les vraies couleurs du logo, pas au-delà : une fusion trop forte peut confondre deux couleurs réelles.",
          "Épaississez les traits fins jusqu'à une largeur qu'un fil peut suivre, ou transformez-les en formes pleines ; supprimez les détails qui feront moins de quelques millimètres à la taille finale.",
          "Contrôlez le nombre de nœuds du résultat : les tracés denses compliquent toutes les étapes suivantes, comme l'explique [pourquoi trop de nœuds posent problème](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe)."
        ]
      },
      {
        type: "h3",
        text: "Et le petit texte ?"
      },
      {
        type: "p",
        text: "Le petit lettrage est le problème classique : à petite taille, les creux des lettres et les traits fins se referment. Agrandissez le texte, choisissez une police plus grasse et sans empattements fins, ou simplifiez le lettrage. Raisonnez ensuite en millimètres, à la taille réelle : un mot qui paraît lisible sur un aperçu de 1 000 pixels peut ne faire que 3 mm de haut sur un logo poitrine, bien en dessous des minimums recommandés par les ateliers."
      },
      {
        type: "h2",
        text: "Que peut faire VectoFix, et que ne fait-il pas ?"
      },
      {
        type: "p",
        text: "VectoFix améliore la vectorisation elle-même. Sa Carte des dégradations montre où le SVG s'écarte de votre image, le pinceau retrace une zone abîmée sans toucher au reste, et le score de fidélité et le nombre de nœuds indiquent si une correction a amélioré ou dégradé le fichier. Le filtre parasites et la fusion des teintes sont les réglages que nous avons utilisés plus haut."
      },
      {
        type: "p",
        text: "Il ne numérise pas pour la broderie. Il ne crée pas de fichier de points, ne choisit pas les types de points, ne règle pas la densité et ne ramène pas les couleurs à un nuancier de fils : tout cela se fait dans votre logiciel de broderie ou chez votre numériseur. Il ne mesure pas non plus la largeur de chaque forme en millimètres ; nos chiffres ci-dessus viennent d'un script de mesure à part."
      },
      {
        type: "h2",
        text: "Que vérifier avant d'envoyer le fichier au numériseur ?"
      },
      {
        type: "ul",
        items: [
          "La taille réelle : indiquez la largeur finale en centimètres, et vérifiez à cette taille votre plus petit texte et votre trait le plus fin.",
          "Le nombre de couleurs : il doit correspondre aux couleurs que vous voulez broder, pas à cent nuances.",
          "L'absence de taches : zoomez sur les bords et sur le fond, où se cachent les formes isolées.",
          "L'absence de dégradés, d'ombres et de trames : ils ne se brodent pas tels quels.",
          "La fidélité : le résultat doit toujours ressembler à votre logo ; la liste de [la checklist avant la découpe laser](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser) vaut aussi ici."
        ]
      },
      {
        type: "h2",
        text: "Conclusion : concevoir pour le fil"
      },
      {
        type: "p",
        text: "Simplifiez avant de numériser. Un logo net, franc et à peu de couleurs se brode mieux qu'une vectorisation fidèle mais tatillonne, et la vectorisation la plus propre commence par la source la plus propre. [VectoFix](/vectofix) offre 3 exports en pleine résolution pour essayer sur vos propres fichiers, et Pro est un achat unique de 39 €. Si vos fichiers servent aussi à la découpe vinyle, voyez [comment nettoyer un vecteur avant la découpe vinyle](/vectofix/blog/nettoyer-un-vecteur-avant-la-decoupe-vinyle). Pour partir du logo plutôt que du SVG, et voir ce qu'un ombré fait au nombre de couleurs, lisez [logo pour la broderie : préparer un fichier vectoriel simple](/blog/logo-pour-la-broderie)."
      },
      { type: "p", text: "À lire aussi : [comment contrôler un SVG avant production](/vectofix/blog/comment-controler-un-svg-avant-production), où nous testons quatre contrôles face à dix défauts." },
    ],
    faq: [
      {
        q: "Pourquoi les micro-formes posent-elles problème en broderie ?",
        a: "Un fil a une largeur physique : une forme plus petite ou plus étroite ne peut pas être remplie. Elle devient un nœud de points, un saut de fil inutile, ou une forme que le numériseur doit supprimer."
      },
      {
        q: "Quelles tailles minimales viser ?",
        a: "En ordre de grandeur, Custom Ink recommande un texte d'au moins 6,35 mm de haut et des traits d'au moins 1,27 mm d'épaisseur. Demandez à votre numériseur les limites de votre machine et de votre tissu."
      },
      {
        q: "Faut-il réduire les couleurs pour la broderie ?",
        a: "Oui, jusqu'aux vraies couleurs du logo. Chaque couleur peut être un changement de fil, et un JPG compressé produit facilement des dizaines de nuances presque identiques."
      },
      {
        q: "Les réglages peuvent-ils rattraper un tracé fait depuis une mauvaise image ?",
        a: "En partie. Sur notre test, un filtre parasites et une fusion des teintes plus forts ont fait passer les tracés de 2 045 à 18, mais il restait plus de deux cents liserés. La source propre n'en laissait aucun."
      },
      {
        q: "VectoFix numérise-t-il pour la broderie ?",
        a: "Non. Il améliore le SVG ; la numérisation en fichier de points se fait dans votre logiciel de broderie ou chez un numériseur."
      }
    ]
  }),
  make({
    slug: "vectoriser-un-logo-basse-resolution-sans-perdre-les-details",
    title: "Comment vectoriser un logo basse résolution sans perdre les détails importants",
    metaTitle: "Vectoriser un logo basse résolution : méthode et limites — VectoFix",
    description: "Logo reçu par mail, capture ou avatar : ce que nous avons mesuré sur des sources de 64 à 400 pixels, faut-il l'agrandir avant de le vectoriser, et comment réparer localement ce qui manque.",
    image: {
      src: "/images/blog/vectofix-logo-basse-resolution-fr.jpg",
      alt: "Un logo de 100 pixels, puis son tracé direct en 4 tracés (écart moyen 2,70 avec l'original, coins un peu arrondis) et son tracé après agrandissement x3 en 31 tracés (écart 2,49, bords plus nets mais pleins de parasites)"
    },
    date: "2026-11-18",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Vectoriser un logo basse résolution fonctionne si l'on part de la meilleure source trouvable, qu'on vectorise en aplats, qu'on vérifie les parties fines à fort zoom et qu'on les répare localement. Ce qu'on ne peut pas faire, c'est retrouver un détail absent de l'image : un vectoriseur redessine ce qu'il voit, il n'invente pas ce qui manque."
      },
      {
        type: "p",
        text: "Un logo arrive en PNG de 200 pixels récupéré sur un site, une signature de mail ou un avatar de réseau social, et il vous faut un vecteur propre. Pour vérifier ce qu'on peut vraiment en attendre, nous avons réduit un logo de démo (un carré violet et un éclair, trois couleurs) à 64, 100, 200 et 400 pixels de large, puis nous l'avons tracé avec le préréglage Aplats de VectoFix. L'écart est la différence moyenne (de 0 à 255) entre le rendu du SVG et le logo d'origine : plus il est bas, plus le tracé est fidèle. Pour la technique générale, voyez notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet)."
      },
      { type: "h2", text: "Que tenter avant de vectoriser ?" },
      {
        type: "p",
        text: "Cherchez une meilleure source. Demandez le fichier d'origine au client ou au graphiste, regardez sur le site s'il existe une version plus grande, un dossier de presse ou un SVG déjà utilisé. Dix minutes de recherche peuvent économiser une heure de réparation, et notre mesure explique pourquoi : la qualité de la compression pèse plus lourd que le nombre de pixels."
      },
      {
        type: "ul",
        items: [
          "PNG propre de 100 pixels : écart de 2,70, avec 4 tracés pour un logo qui en compte 3.",
          "JPEG de 400 pixels (qualité 40) : écart de 3,00 et 57 tracés, donc moins fidèle et plus bruité que le PNG quatre fois plus petit.",
          "JPEG de 100 pixels (qualité 40) : écart de 6,14 et 26 tracés."
        ]
      },
      {
        type: "p",
        text: "Entre deux fichiers, préférez donc celui qui n'a pas été recompressé, même s'il est plus petit. Si vous n'avez que la capture d'une capture, c'est le cas le plus difficile, que nous détaillons dans [les bords crénelés après une vectorisation](/vectofix/blog/corriger-les-bords-creneles-apres-vectorisation)."
      },
      { type: "h2", text: "À partir de quelle taille un logo simple se vectorise-t-il bien ?" },
      {
        type: "p",
        text: "Pour un logo en aplats, tracé directement, l'écart tombe vite : 6,18 à 64 pixels, 2,70 à 100, 1,48 à 200 et 0,77 à 400. Le nombre de tracés reste lui à peu près stable, entre 4 et 5, ce qui est ce qu'on attend d'un logo simple. À 64 pixels, le tracé est reconnaissable mais ses coins sont arrondis : l'image ne contient tout simplement pas l'information d'un angle vif."
      },
      {
        type: "p",
        text: "Le seuil n'est donc pas un chiffre magique, il dépend de l'usage. Pour un avatar ou une vignette, 100 pixels suffisent. Pour une découpe ou une impression grand format, où l'on voit les coins, il vaut mieux viser 200 pixels et plus, ou obtenir l'original. C'est la même logique que dans notre article sur [le logo flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement), vu du côté du fichier vectoriel."
      },
      { type: "h2", text: "Faut-il agrandir l'image avant de la vectoriser ?" },
      {
        type: "p",
        text: "C'est le conseil qu'on lit partout, et notre mesure le nuance fortement. Nous avons agrandi chaque source de trois fois (rééchantillonnage Lanczos) avant le tracé, puis comparé au tracé direct."
      },
      {
        type: "ul",
        items: [
          "64 pixels : écart de 6,18 à 3,83 (gain réel), mais de 5 à 20 tracés.",
          "100 pixels : écart de 2,70 à 2,49 (gain léger), mais de 4 à 31 tracés.",
          "200 pixels : écart de 1,48 à 1,23, mais de 4 à 32 tracés.",
          "400 pixels : écart de 0,77 à 0,98, donc un résultat moins fidèle, avec 52 tracés au lieu de 4."
        ]
      },
      {
        type: "p",
        text: "L'agrandissement affine les bords, mais il multiplie aussi les petits tracés parasites le long des bords (on les voit sur l'image de couverture). Pour un logo de trois couleurs, passer de 4 à 31 tracés est un mauvais prix à payer pour 0,2 point de fidélité. L'agrandissement ne vaut donc la peine qu'en dessous d'environ 100 pixels, et il faut alors compter sur un nettoyage ensuite, avec le filtre de parasites ou la méthode décrite dans [corriger les petites formes et artefacts](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg). Dans VectoFix, c'est d'ailleurs en local que l'agrandissement est utilisé : le Pinceau retrace la zone peinte après l'avoir agrandie jusqu'à trois fois, sans toucher au reste du tracé."
      },
      { type: "h2", text: "Quels détails sont les plus exposés ?" },
      {
        type: "p",
        text: "Les lettres fines, les petites contreformes (l'intérieur d'un « e » ou d'un « a ») et les fins écarts entre deux formes. Dans une petite image, un trait ne fait qu'un ou deux pixels de large, ce qui laisse presque rien à suivre. Le vectoriseur fusionne alors ce trait avec son voisin, ou l'efface comme du bruit. Nous expliquons ce mécanisme dans [pourquoi une conversion PNG vers SVG ne ressemble pas à l'original](/vectofix/blog/pourquoi-conversion-png-svg-ne-ressemble-pas-a-l-original)."
      },
      {
        type: "p",
        text: "Un réglage global ne résout pas cela : monter le filtre de parasites efface les parasites mais aussi les traits fins, et baisser le nombre de couleurs fusionne des teintes voisines qui sont parfois deux vraies couleurs. C'est pourquoi la réparation locale est plus sûre qu'un nouveau passage avec d'autres curseurs."
      },
      { type: "h2", text: "Comment réparer ce qui a été perdu ?" },
      {
        type: "p",
        text: "Repérez les zones abîmées, puis retracez-les localement, comme dans [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique). VectoFix le fait en peignant sur la zone au Pinceau, avec une carte des dégradations qui montre où le SVG s'écarte de votre image. Pour des lettres simplement illisibles dans la source, les options honnêtes sont de retaper le texte dans une police voisine, ou de redessiner ces quelques formes à la main dans un éditeur comme [Inkscape](https://inkscape.org)."
      },
      { type: "h2", text: "Quelles limites faut-il accepter ?" },
      {
        type: "p",
        text: "Un vectoriseur suit des pixels. Si la source est floue, le SVG aura des coins arrondis là où l'original en avait de vifs, comme dans notre exemple à 100 pixels. Si un trait fin a disparu de l'image, il a disparu pour de bon. Dites au client à quoi s'attendre, et obtenez le dessin d'origine si le résultat doit être exact : une découpe laser ou une enseigne ne pardonnent pas un coin arrondi."
      },
      { type: "h2", text: "Conclusion : meilleure source d'abord, tracé direct, réparation locale" },
      {
        type: "p",
        text: "Un petit logo peut donner un bon SVG quand ses formes sont simples. Partez de la source la moins compressée, tracez-la directement en aplats, n'agrandissez que les très petites images, puis réparez ce qui compte. Vous pouvez essayer [VectoFix](/vectofix) avec 3 exports en pleine résolution ; Pro est un achat unique de 39 €. Si vous partez de zéro, [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas) décrit la méthode complète."
      },
      { type: "p", text: "Pour aller plus loin : si le logo doit finir sur une bâche ou une enseigne, voyez [comment convertir un logo PNG en SVG pour l'impression grand format](/vectofix/blog/convertir-un-logo-png-en-svg-pour-l-impression-grand-format), où nous mesurons l'écart d'un tracé agrandi à 2 mètres." },
      { type: "p", text: "Pour les très petits éléments (points, trous, traits fins), la règle de taille du filtre parasites est mesurée dans [pourquoi les petits détails disparaissent quand on convertit un PNG en SVG](/vectofix/blog/pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg)." },
      { type: "p", text: "À lire aussi : quand vectoriser automatiquement, tracer à la main ou réparer localement, avec des mesures, est traité dans [vectorisation automatique ou traçage manuel](/vectofix/blog/vectorisation-automatique-ou-tracage-manuel)." },
      { type: "p", text: "Sur le même sujet : [pourquoi la vectorisation de logo donne souvent de mauvais résultats](/vectofix/blog/pourquoi-la-vectorisation-de-logo-donne-souvent-de-mauvais-resultats), avec des mesures sur les lettres et les couleurs." },
    ],
    faq: [
      {
        q: "Peut-on vectoriser un très petit logo ?",
        a: "Oui, mais le résultat est limité par les pixels disponibles. Dans notre mesure, un logo simple de 64 pixels donne un tracé reconnaissable aux coins arrondis, et un logo de 200 pixels ou plus un tracé net."
      },
      {
        q: "Le SVG aura-t-il plus de détails que le PNG ?",
        a: "Non. Un vectoriseur redessine ce qui est dans l'image, il ne retrouve pas le détail manquant. Il peut en revanche rendre les bords nets et le fichier redimensionnable."
      },
      {
        q: "Faut-il agrandir l'image avant de la vectoriser ?",
        a: "Rarement. Sur notre logo de démo, l'agrandissement x3 n'améliorait nettement le tracé qu'à 64 pixels, et multipliait par 4 à 13 le nombre de tracés. Pour les zones abîmées, retracer localement est plus efficace."
      },
      {
        q: "Un JPEG de grande taille vaut-il mieux qu'un petit PNG ?",
        a: "Pas forcément. Sur notre logo, un JPEG de 400 pixels en qualité 40 était moins fidèle (écart 3,00) qu'un PNG propre de 100 pixels (écart 2,70) : les parasites de compression coûtent plus que les pixels manquants."
      },
      {
        q: "Vaut-il la peine de demander le fichier d'origine ?",
        a: "Presque toujours : une meilleure source fait gagner plus de temps que n'importe quelle réparation, et c'est indispensable si le résultat doit être exact (découpe, enseigne, impression grand format)."
      }
    ]
  }),
  make({
    slug: "how-to-vectorize-a-low-resolution-logo-without-losing-details",
    title: "How to Vectorize a Low-Resolution Logo Without Losing Important Details",
    metaTitle: "Vectorize a Low-Resolution Logo: Method and Limits — VectoFix",
    description: "Logo received by email, screenshot or avatar: what we measured on sources from 64 to 400 pixels, whether to enlarge before tracing, and how to repair what is missing locally.",
    image: {
      src: "/images/blog/vectofix-low-resolution-logo-en.jpg",
      alt: "A 100-pixel logo, then its direct trace in 4 paths (mean error 2.70 against the original, slightly rounded corners) and its trace after a x3 enlargement in 31 paths (error 2.49, sharper edges but full of specks)"
    },
    date: "2026-11-18",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Vectorizing a low-resolution logo works if you start from the best source you can find, trace in flat colours, check the thin parts at high zoom and repair them locally. What you cannot do is recover detail that is not in the image: a tracer redraws what it sees, it does not invent what is missing."
      },
      {
        type: "p",
        text: "A logo arrives as a 200-pixel PNG pulled from a website, an email signature or a social media avatar, and you need a clean vector. To see what you can realistically expect, we shrank a demo logo (a purple square with a lightning bolt, three colours) to 64, 100, 200 and 400 pixels wide, then traced it with VectoFix's Flat preset. The error is the mean difference (from 0 to 255) between the rendered SVG and the original logo: the lower it is, the more faithful the trace. For the general technique, see our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide)."
      },
      { type: "h2", text: "What should you try before vectorizing?" },
      {
        type: "p",
        text: "Look for a better source. Ask the client or designer for the original file, check the website for a larger version, a press kit or an SVG already in use. Ten minutes of searching can save an hour of repair, and our measurement shows why: compression quality matters more than pixel count."
      },
      {
        type: "ul",
        items: [
          "Clean 100-pixel PNG: error 2.70, with 4 paths for a logo that has 3.",
          "400-pixel JPEG (quality 40): error 3.00 and 57 paths, so less faithful and noisier than the PNG four times smaller.",
          "100-pixel JPEG (quality 40): error 6.14 and 26 paths."
        ]
      },
      {
        type: "p",
        text: "Between two files, prefer the one that has not been recompressed, even if it is smaller. If all you have is a screenshot of a screenshot, that is the hardest case, which we cover in [jagged edges after vectorization](/vectofix/blog/how-to-fix-jagged-edges-after-image-vectorization)."
      },
      { type: "h2", text: "How small can a simple logo be and still vectorize well?" },
      {
        type: "p",
        text: "For a flat-colour logo traced directly, the error drops quickly: 6.18 at 64 pixels, 2.70 at 100, 1.48 at 200 and 0.77 at 400. The number of paths stays roughly stable, between 4 and 5, which is what you expect from a simple logo. At 64 pixels the trace is recognizable but its corners are rounded: the image simply does not contain the information for a sharp angle."
      },
      {
        type: "p",
        text: "So there is no magic threshold, it depends on the use. For an avatar or a thumbnail, 100 pixels is enough. For cutting or large-format printing, where corners show, aim for 200 pixels or more, or get the original. It is the same logic as in our article on [a blurry logo when enlarged](/blog/blurry-logo-when-enlarged), seen from the vector file's side."
      },
      { type: "h2", text: "Should you enlarge the image before tracing it?" },
      {
        type: "p",
        text: "It is advice you read everywhere, and our measurement qualifies it strongly. We enlarged each source three times (Lanczos resampling) before tracing, then compared with the direct trace."
      },
      {
        type: "ul",
        items: [
          "64 pixels: error from 6.18 to 3.83 (a real gain), but from 5 to 20 paths.",
          "100 pixels: error from 2.70 to 2.49 (a slight gain), but from 4 to 31 paths.",
          "200 pixels: error from 1.48 to 1.23, but from 4 to 32 paths.",
          "400 pixels: error from 0.77 to 0.98, a less faithful result, with 52 paths instead of 4."
        ]
      },
      {
        type: "p",
        text: "Enlarging sharpens the edges, but it also multiplies the small stray paths along the edges (you can see them in the cover image). For a three-colour logo, going from 4 to 31 paths is a poor price for 0.2 points of fidelity. Enlarging is only worth it below roughly 100 pixels, and you then need to clean up afterwards, with the speckle filter or the method in [fixing tiny shapes and artifacts](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg). In VectoFix, enlargement is actually used locally: the Brush re-traces the painted zone after enlarging it up to three times, without touching the rest of the trace."
      },
      { type: "h2", text: "Which details are most at risk?" },
      {
        type: "p",
        text: "Thin lettering, small counters (the inside of an 'e' or an 'a') and fine gaps between two shapes. In a small image, a stroke is only one or two pixels wide, which leaves almost nothing to follow. The tracer then merges that stroke with its neighbour, or erases it as noise. We explain this mechanism in [why PNG to SVG conversion doesn't look like the original](/vectofix/blog/why-png-to-svg-conversion-doesnt-look-like-the-original)."
      },
      {
        type: "p",
        text: "A global setting does not solve this: raising the speckle filter removes the specks but also the thin strokes, and lowering the colour count merges neighbouring tones that are sometimes two real colours. This is why a local repair is safer than another pass with different sliders."
      },
      { type: "h2", text: "How do you repair what was lost?" },
      {
        type: "p",
        text: "Locate the damaged zones, then re-trace them locally, as in [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization). VectoFix does it by painting over the zone with the Brush, with a damage map showing where the SVG departs from your image. For letters that are simply unreadable in the source, the honest options are to retype the text in a matching font, or to redraw those few shapes by hand in an editor such as [Inkscape](https://inkscape.org)."
      },
      { type: "h2", text: "What limits should you accept?" },
      {
        type: "p",
        text: "A tracer follows pixels. If the source is blurry, the SVG will have rounded corners where the original had sharp ones, as in our 100-pixel example. If a thin line was lost in the image, it is gone for good. Tell the client what to expect, and get the original artwork if the result must be exact: laser cutting or signage will not forgive a rounded corner."
      },
      { type: "h2", text: "Conclusion: best source first, direct trace, local repair" },
      {
        type: "p",
        text: "A small logo can become a good SVG when its shapes are simple. Start from the least compressed source, trace it directly in flat colours, enlarge only very small images, then repair what matters. You can try [VectoFix](/vectofix/en) with 3 full-resolution exports; Pro is a one-time €39. If you are starting from scratch, [vectorizing a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step) describes the full method."
      },
      { type: "p", text: "Going further: if the logo is headed for a banner or a sign, see [how to convert a logo from PNG to SVG for large-format print](/vectofix/blog/how-to-convert-a-logo-from-png-to-svg-for-high-end-print), where we measure how far a trace drifts when enlarged to 2 metres." },
      { type: "p", text: "For very small elements (dots, holes, thin strokes), the size rule of the speckle filter is measured in [why small details disappear when you convert PNG to SVG](/vectofix/blog/why-small-details-disappear-when-you-convert-png-to-svg)." },
      { type: "p", text: "Related reading: when to trace automatically, by hand or with a local repair, with measurements, is covered in [automatic vectorization vs manual tracing](/vectofix/blog/automatic-vectorization-vs-manual-tracing)." },
      { type: "p", text: "On the same subject: [why logo vectorization often produces bad results](/vectofix/blog/why-logo-vectorization-often-produces-bad-results), with measurements on letters and colours." },
    ],
    faq: [
      {
        q: "Can I vectorize a very small logo?",
        a: "Yes, but the result is limited by the pixels available. In our measurement, a simple 64-pixel logo gives a recognizable trace with rounded corners, and a logo of 200 pixels or more gives a clean one."
      },
      {
        q: "Will the SVG have more detail than the PNG?",
        a: "No. A tracer redraws what is in the image, it does not recover missing detail. It can, however, make the edges sharp and the file scalable."
      },
      {
        q: "Should I enlarge the image before tracing?",
        a: "Rarely. On our demo logo, a x3 enlargement clearly improved the trace only at 64 pixels, and multiplied the path count by 4 to 13. For damaged zones, re-tracing locally is more effective."
      },
      {
        q: "Is a large JPEG better than a small PNG?",
        a: "Not necessarily. On our logo, a 400-pixel JPEG at quality 40 was less faithful (error 3.00) than a clean 100-pixel PNG (error 2.70): compression artifacts cost more than missing pixels."
      },
      {
        q: "Is it worth asking for the original file?",
        a: "Almost always: a better source saves more time than any repair, and it is essential if the result must be exact (cutting, signage, large-format printing)."
      }
    ]
  }),
  make({
    slug: "convertir-un-logo-png-en-svg-pour-l-impression-grand-format",
    title: "Comment convertir un logo PNG en SVG pour l'impression grand format",
    metaTitle: "Logo PNG en SVG pour bâche ou enseigne : la méthode mesurée — VectoFix",
    description: "Bâche, enseigne, signalétique : ce que nous avons mesuré en agrandissant un logo vectorisé à 2 mètres, pourquoi le score à l'écran ne suffit pas, et les contrôles à faire avant d'envoyer le fichier.",
    image: {
      src: "/images/blog/vectofix-logo-impression-grand-format-fr.jpg",
      alt: "Détail de la pointe d'un logo imprimé à 2 mètres de large : le logo d'origine, le tracé fait depuis un PNG de 300 pixels (score écran 99,3, décalage jusqu'à 8 mm, en rouge) et le tracé fait depuis un PNG de 1 200 pixels (score 99,8, décalage jusqu'à 2,4 mm)"
    },
    date: "2026-11-20",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Pour imprimer un logo en grand format, vectorisez-le à partir de la source la plus grande et la plus propre possible, en aplats, puis contrôlez-le à l'échelle où il sera imprimé, pas à celle de l'écran. Un tracé qui semble parfait sur votre moniteur peut s'écarter de plusieurs millimètres du logo d'origine une fois agrandi sur une bâche. Vérifiez ensuite les couleurs clés et demandez à l'imprimeur le format exact qu'il attend."
      },
      {
        type: "p",
        text: "L'impression en grand amplifie tout. Pour mesurer à quel point, nous avons pris un logo de démo (un carré violet aux coins arrondis et un éclair, trois couleurs), nous l'avons exporté en PNG de 150 à 2 400 pixels de large, puis tracé avec le préréglage Aplats de VectoFix. Chaque SVG obtenu a ensuite été agrandi comme pour un logo imprimé à 2 mètres de large et comparé au logo vectoriel d'origine. Pour savoir pourquoi l'imprimeur réclame un fichier vectoriel, lisez d'abord [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel)."
      },
      { type: "h2", text: "Pourquoi un logo qui semble parfait à l'écran ne l'est pas sur une bâche ?" },
      {
        type: "p",
        text: "Parce qu'un vectoriseur ne connaît que votre PNG. Il dessine des courbes qui passent au mieux par ses pixels ; entre deux pixels, il devine. À l'écran, cette part de devinette tient dans un pixel et ne se voit pas. Agrandie cinquante fois, elle devient une courbe qui s'écarte franchement de l'original."
      },
      {
        type: "p",
        text: "C'est exactement ce que montre notre mesure. Tracé depuis un PNG de 300 pixels, le logo obtient un score de fidélité de 99,3 sur 100 à l'écran, calculé comme dans VectoFix. Imprimé à 2 mètres, son contour s'écarte pourtant jusqu'à 8 mm du logo d'origine, en particulier aux pointes de l'éclair (voir l'image). Le score n'est pas faux : il dit que le SVG ressemble à votre PNG. Il ne peut pas dire ce que votre PNG ne contenait pas."
      },
      { type: "h2", text: "Quelle taille de source faut-il pour l'impression grand format ?" },
      {
        type: "p",
        text: "La plus grande disponible, car l'écart à l'impression baisse nettement avec la taille de la source. Voici, pour un logo imprimé à 2 mètres de large, le décalage maximal mesuré entre le contour du tracé et celui du logo d'origine :"
      },
      {
        type: "ul",
        items: [
          "PNG de 150 pixels : score écran 98,8, décalage jusqu'à 17 mm.",
          "PNG de 300 pixels : score écran 99,3, décalage jusqu'à 8 mm.",
          "PNG de 600 pixels : score écran 99,6, décalage jusqu'à 5 mm.",
          "PNG de 1 200 pixels : score écran 99,8, décalage jusqu'à 2,4 mm.",
          "PNG de 2 400 pixels : score écran 99,8, décalage jusqu'à 2 mm."
        ]
      },
      {
        type: "p",
        text: "Deux remarques honnêtes. D'abord, les scores à l'écran sont tous excellents et très proches : ils ne permettent pas, à eux seuls, de choisir la bonne source pour une bâche. Ensuite, au-delà de 1 200 pixels le gain devient faible ; le plancher d'environ 2 mm vient en partie de la mesure elle-même (le lissage des bords au rendu). Notre logo est simple : un logo avec des lettres fines ou de petits détails demande une source plus grande encore. Si vous n'avez qu'un petit fichier, voyez [comment vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)."
      },
      {
        type: "p",
        text: "Ce que ces millimètres représentent à l'œil dépend de la distance de lecture : une bâche lue à dix mètres pardonne plus qu'un panneau vu de près ou qu'une vitrine. Votre imprimeur connaît ces distances ; la question à vous poser est simplement de savoir si votre tracé est fidèle à cette échelle."
      },
      { type: "h2", text: "Comment contrôler le tracé à l'échelle d'impression ?" },
      {
        type: "p",
        text: "Zoomez fort, zone par zone, en comparant avec l'original. Dans VectoFix, maintenez la touche Espace pour afficher l'original à la place du rendu SVG, au même zoom, et ouvrez la carte des dégradations : elle surligne en rouge les endroits où le SVG s'écarte de votre image. Regardez en priorité ce qui trahit un tracé approximatif une fois agrandi :"
      },
      {
        type: "ul",
        items: [
          "Les pointes et les angles vifs, qui ont tendance à s'arrondir ou à se décaler.",
          "Les courbes longues, qui doivent rester régulières, sans petites ondulations. Voyez [comment corriger les bords crénelés après vectorisation](/vectofix/blog/corriger-les-bords-creneles-apres-vectorisation).",
          "Les lettres et leurs contreformes (l'intérieur d'un « o » ou d'un « e »), qui doivent garder leurs proportions.",
          "Les parasites : une tache d'un pixel invisible à l'écran devient une marque de plusieurs millimètres. Voyez [corriger les petites formes et artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg)."
        ]
      },
      {
        type: "p",
        text: "Quand une zone est abîmée, réparez-la localement plutôt que de relancer tout le tracé avec d'autres curseurs : avec le Pinceau, VectoFix retrace seulement la zone peinte, sans toucher au reste. C'est la méthode décrite dans [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique)."
      },
      { type: "h2", text: "Les couleurs du logo restent-elles exactes ?" },
      {
        type: "p",
        text: "Presque, mais pas forcément au code près. Un vectoriseur construit sa palette à partir des pixels, et les bords lissés d'un PNG mélangent les teintes. Sur notre logo, le violet est ressorti identique (#7952F5), mais le blanc est devenu #FEFEFE au lieu de #FFFFFF, et le cyan #3FD6FA ou #41D4FA au lieu de #3FD7FB selon la taille de la source."
      },
      {
        type: "p",
        text: "Ces écarts sont invisibles à l'œil, mais ils comptent dans deux cas. Si votre charte impose des codes précis, remplacez les couleurs du SVG par les bonnes valeurs dans un éditeur. Et si le blanc doit être imprimé avec une encre blanche, ou au contraire laisser voir le support (vinyle, textile, plexiglas), un « presque blanc » peut être traité comme une couleur à imprimer : remettez-le en blanc pur et demandez à l'imprimeur comment il gère le blanc. Pour les teintes d'impression (CMJN, Pantone), c'est aussi lui qui vous dira comment les indiquer."
      },
      { type: "h2", text: "Quel format envoyer à l'imprimeur ?" },
      {
        type: "p",
        text: "Celui qu'il demande : posez la question avant d'envoyer. Beaucoup d'imprimeurs acceptent le SVG, d'autres préfèrent un PDF vectoriel, un fichier AI ou EPS. VectoFix exporte en SVG (et en PNG) ; pour un PDF vectoriel, ouvrez le SVG dans un logiciel comme [Inkscape](https://inkscape.org), gratuit, et enregistrez-en une copie au format PDF. Les courbes restent des courbes : le fichier ne redevient pas une image."
      },
      {
        type: "ul",
        items: [
          "Le texte : un logo vectorisé ne contient pas de police, les lettres sont déjà des formes. Pas de risque de police manquante chez l'imprimeur.",
          "Les dimensions finales et le fond perdu (la marge de débord autour de la zone imprimée) : demandez les valeurs à l'imprimeur.",
          "Le mode colorimétrique et la façon d'indiquer les couleurs de la marque.",
          "Une épreuve : pour une enseigne ou une bâche coûteuse, demandez un bon à tirer, voire une épreuve imprimée d'un détail à l'échelle 1."
        ]
      },
      { type: "h2", text: "Et si la source est trop pauvre pour un grand format ?" },
      {
        type: "p",
        text: "Cherchez d'abord une meilleure source : le fichier d'origine chez le client ou le graphiste, une version plus grande sur son site, un dossier de presse. Pour un logo de quelques centaines de pixels destiné à une enseigne, c'est presque toujours le meilleur investissement de temps. À défaut, réparez les zones visibles à l'échelle d'impression, et pour les formes essentielles (les lettres du nom, un symbole), redessinez-les à la main dans un éditeur. Le résultat sera un logo propre, pas une copie exacte : dites-le au client. Pour comprendre d'où viennent les écarts, lisez [pourquoi une conversion PNG vers SVG ne ressemble pas à l'original](/vectofix/blog/pourquoi-conversion-png-svg-ne-ressemble-pas-a-l-original)."
      },
      { type: "h2", text: "Conclusion : juger le fichier à la taille où il sera imprimé" },
      {
        type: "p",
        text: "Un score de fidélité à l'écran dit si le SVG ressemble à votre image, pas s'il tiendra sur une bâche. Partez de la plus grande source propre, tracez en aplats, contrôlez pointes, courbes et lettres à fort zoom, réparez localement, corrigez les couleurs clés, puis envoyez le format demandé par l'imprimeur. Vous pouvez essayer [VectoFix](/vectofix) avec 3 exports en pleine résolution ; Pro est un achat unique de 39 €."
      },
      { type: "p", text: "Pour le côté pratique, de la préparation du logo à l'export et aux questions à poser à l'imprimeur, voyez [logo pour une bâche ou un grand format : préparer le fichier](/blog/logo-pour-une-bache-grand-format)." },
    ],
    faq: [
      {
        q: "Le SVG est-il accepté pour l'impression grand format ?",
        a: "Souvent, mais pas toujours : certains imprimeurs préfèrent un PDF vectoriel, un AI ou un EPS. Demandez avant d'envoyer ; un SVG s'enregistre en PDF vectoriel dans Inkscape."
      },
      {
        q: "Quelle taille de PNG faut-il pour vectoriser un logo destiné à une bâche ?",
        a: "La plus grande disponible. Sur notre logo imprimé à 2 m, le contour s'écartait jusqu'à 8 mm depuis un PNG de 300 pixels, contre 2,4 mm depuis 1 200 pixels."
      },
      {
        q: "Un bon score de fidélité suffit-il ?",
        a: "Non. Il compare le SVG à votre PNG, à la taille du PNG. Tous nos tracés dépassaient 98,7 sur 100, alors que leur précision à l'échelle d'une bâche variait de 2 à 17 mm."
      },
      {
        q: "Les couleurs du logo restent-elles exactes ?",
        a: "Pas toujours au code près : sur notre logo, le blanc est devenu #FEFEFE et le cyan a légèrement bougé. Remettez les couleurs de la charte dans un éditeur et demandez à l'imprimeur comment indiquer les teintes."
      },
      {
        q: "Peut-on réparer une seule lettre ?",
        a: "Oui. Dans VectoFix, le Pinceau retrace seulement la zone peinte. Pour une lettre illisible dans la source, la redessiner à la main reste plus sûr."
      }
    ]
  }),
  make({
    slug: "how-to-convert-a-logo-from-png-to-svg-for-high-end-print",
    title: "How to Convert a Logo From PNG to SVG for High-End, Large-Format Print",
    metaTitle: "PNG Logo to SVG for Banners and Signs: A Measured Method — VectoFix",
    description: "Banners, signs, wayfinding: what we measured when enlarging a vectorized logo to 2 metres, why the on-screen score is not enough, and the checks to run before sending the file.",
    image: {
      src: "/images/blog/vectofix-logo-large-format-print-en.jpg",
      alt: "Close-up of the tip of a logo printed 2 metres wide: the original logo, the trace made from a 300-pixel PNG (on-screen score 99.3, off by up to 8 mm, in red) and the trace made from a 1,200-pixel PNG (score 99.8, off by up to 2.4 mm)"
    },
    date: "2026-11-20",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "To print a logo at large format, vectorize it from the largest and cleanest source you can get, in flat colours, then check it at the scale it will be printed, not at screen scale. A trace that looks perfect on your monitor can be several millimetres off the original logo once enlarged on a banner. Then check the key colours and ask the printer for the exact format they expect."
      },
      {
        type: "p",
        text: "Large print magnifies everything. To measure how much, we took a demo logo (a purple rounded square and a lightning bolt, three colours), exported it as a PNG from 150 to 2,400 pixels wide, and traced it with VectoFix's Flat preset. Each resulting SVG was then enlarged as for a logo printed 2 metres wide and compared with the original vector logo. For why printers ask for a vector file in the first place, start with [why printers ask for vector files](/blog/why-printers-ask-for-vector-files)."
      },
      { type: "h2", text: "Why doesn't a logo that looks perfect on screen hold up on a banner?" },
      {
        type: "p",
        text: "Because a tracer only knows your PNG. It draws curves that pass as well as possible through its pixels; between two pixels, it guesses. On screen, that guesswork fits inside one pixel and is invisible. Enlarged fifty times, it becomes a curve that clearly departs from the original."
      },
      {
        type: "p",
        text: "That is exactly what our measurement shows. Traced from a 300-pixel PNG, the logo gets a fidelity score of 99.3 out of 100 on screen, computed as in VectoFix. Printed 2 metres wide, its outline is nonetheless up to 8 mm off the original logo, especially at the tips of the bolt (see the image). The score is not wrong: it says the SVG looks like your PNG. It cannot say what your PNG did not contain."
      },
      { type: "h2", text: "What source size do you need for large-format print?" },
      {
        type: "p",
        text: "The largest available, because the error at print size drops sharply with the size of the source. Here, for a logo printed 2 metres wide, is the maximum offset we measured between the outline of the trace and that of the original logo:"
      },
      {
        type: "ul",
        items: [
          "150-pixel PNG: on-screen score 98.8, off by up to 17 mm.",
          "300-pixel PNG: on-screen score 99.3, off by up to 8 mm.",
          "600-pixel PNG: on-screen score 99.6, off by up to 5 mm.",
          "1,200-pixel PNG: on-screen score 99.8, off by up to 2.4 mm.",
          "2,400-pixel PNG: on-screen score 99.8, off by up to 2 mm."
        ]
      },
      {
        type: "p",
        text: "Two honest remarks. First, the on-screen scores are all excellent and very close: on their own, they cannot tell you which source is right for a banner. Second, beyond 1,200 pixels the gain becomes small; the floor of about 2 mm partly comes from the measurement itself (edge smoothing when rendering). Our logo is simple: a logo with thin lettering or small details needs an even larger source. If all you have is a small file, see [how to vectorize a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)."
      },
      {
        type: "p",
        text: "What those millimetres mean to the eye depends on viewing distance: a banner read from ten metres forgives more than a sign seen up close or a shop window. Your printer knows those distances; the question for you is simply whether your trace is faithful at that scale."
      },
      { type: "h2", text: "How do you check the trace at print scale?" },
      {
        type: "p",
        text: "Zoom in hard, area by area, comparing with the original. In VectoFix, hold the Space bar to show the original in place of the SVG render at the same zoom, and open the damage map: it highlights in red where the SVG departs from your image. Look first at what gives away a rough trace once enlarged:"
      },
      {
        type: "ul",
        items: [
          "Tips and sharp corners, which tend to round off or shift.",
          "Long curves, which must stay even, without small wobbles. See [how to fix jagged edges after image vectorization](/vectofix/blog/how-to-fix-jagged-edges-after-image-vectorization).",
          "Letters and their counters (the inside of an 'o' or an 'e'), which must keep their proportions.",
          "Specks: a one-pixel spot invisible on screen becomes a mark several millimetres wide. See [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg)."
        ]
      },
      {
        type: "p",
        text: "When an area is damaged, repair it locally rather than re-running the whole trace with other sliders: with the Brush, VectoFix re-traces only the painted area and leaves the rest alone. That is the method described in [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization)."
      },
      { type: "h2", text: "Do the logo's colours stay exact?" },
      {
        type: "p",
        text: "Nearly, but not necessarily to the exact code. A tracer builds its palette from the pixels, and the smoothed edges of a PNG mix shades. On our logo, the purple came out identical (#7952F5), but white became #FEFEFE instead of #FFFFFF, and the cyan #3FD6FA or #41D4FA instead of #3FD7FB, depending on the source size."
      },
      {
        type: "p",
        text: "Those differences are invisible to the eye, but they matter in two cases. If your brand guidelines require precise codes, replace the SVG's colours with the right values in an editor. And if white must be printed with white ink, or on the contrary let the material show through (vinyl, textile, acrylic), an 'almost white' may be treated as a colour to print: set it back to pure white and ask the printer how they handle white. For print colours (CMYK, Pantone), they are also the ones to tell you how to specify them."
      },
      { type: "h2", text: "Which format should you send the printer?" },
      {
        type: "p",
        text: "The one they ask for: ask before sending. Many printers accept SVG, others prefer a vector PDF, an AI or an EPS file. VectoFix exports SVG (and PNG); for a vector PDF, open the SVG in a program such as [Inkscape](https://inkscape.org), which is free, and save a copy as PDF. The curves stay curves: the file does not turn back into an image."
      },
      {
        type: "ul",
        items: [
          "Text: a vectorized logo contains no font, the letters are already shapes. No risk of a missing font at the printer.",
          "Final dimensions and bleed (the overflow margin around the printed area): ask the printer for the values.",
          "Colour mode and how to specify the brand colours.",
          "A proof: for an expensive sign or banner, ask for a proof, or even a printed proof of a detail at full scale."
        ]
      },
      { type: "h2", text: "What if the source is too poor for large format?" },
      {
        type: "p",
        text: "Look for a better source first: the original file from the client or the designer, a larger version on their website, a press kit. For a logo of a few hundred pixels destined for a sign, it is almost always the best use of your time. Failing that, repair the areas that show at print scale, and redraw the essential shapes (the letters of the name, a symbol) by hand in an editor. The result will be a clean logo, not an exact copy: tell the client. To understand where the differences come from, read [why a PNG to SVG conversion doesn't look like the original](/vectofix/blog/why-png-to-svg-conversion-doesnt-look-like-the-original)."
      },
      { type: "h2", text: "Conclusion: judge the file at the size it will be printed" },
      {
        type: "p",
        text: "An on-screen fidelity score tells you whether the SVG looks like your image, not whether it will hold up on a banner. Start from the largest clean source, trace in flat colours, check tips, curves and lettering at high zoom, repair locally, fix the key colours, then send the format the printer asks for. You can try [VectoFix](/vectofix/en) with 3 full-resolution exports; Pro is a one-time €39."
      },
      { type: "p", text: "For the practical side, from preparing the logo to exporting and what to ask the printer, see [logo for a banner or large format: preparing the file](/blog/logo-for-a-large-format-banner)." },
    ],
    faq: [
      {
        q: "Is SVG accepted for large-format printing?",
        a: "Often, but not always: some printers prefer a vector PDF, an AI or an EPS. Ask before sending; an SVG can be saved as a vector PDF in Inkscape."
      },
      {
        q: "What PNG size do you need to vectorize a logo for a banner?",
        a: "The largest available. On our logo printed 2 m wide, the outline was up to 8 mm off from a 300-pixel PNG, against 2.4 mm from 1,200 pixels."
      },
      {
        q: "Is a good fidelity score enough?",
        a: "No. It compares the SVG with your PNG, at the PNG's size. All our traces scored above 98.7 out of 100, while their accuracy at banner scale ranged from 2 to 17 mm."
      },
      {
        q: "Do the logo's colours stay exact?",
        a: "Not always to the exact code: on our logo, white became #FEFEFE and the cyan shifted slightly. Put the brand colours back in an editor and ask the printer how to specify shades."
      },
      {
        q: "Can I repair just one letter?",
        a: "Yes. In VectoFix, the Brush re-traces only the painted area. For a letter that is illegible in the source, redrawing it by hand is still safer."
      }
    ]
  }),
  make({
    slug: "how-to-repair-a-vector-trace-without-re-tracing-the-entire-image",
    title: "How to Repair a Vector Trace Without Re-Tracing the Entire Image",
    metaTitle: "Repair a Vector Trace Without Re-Tracing — VectoFix",
    description: "A bad trace does not mean starting over. How to isolate the damaged zone, re-trace it separately and merge it back, without forty minutes of pen work.",
    date: "2026-11-27",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "To repair a vector trace without redoing it, find the damaged zones, re-trace only those at a finer scale and merge the result into the existing file. The rest of the trace, which was already good, stays untouched. This saves time and avoids breaking what works." },
      { type: "p", text: "You ran an automatic trace and 90 percent of it is fine. A thin letter has merged, an inner shape is filled in, an edge is rough. Starting from scratch with new settings risks making the good parts worse. This article shows how to repair locally, by hand and with a tool. For the diagnosis step, read [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization)." },
      { type: "h2", text: "Why is re-tracing the whole image the wrong reflex?" },
      { type: "p", text: "Global settings apply everywhere. Raising the precision to save one letter makes the whole file heavier. Lowering it to clean a noisy corner flattens details elsewhere. Each attempt moves the problem instead of solving it, which we explain in [why one slider cannot fix a whole trace](/vectofix/blog/one-slider-cant-fix-a-whole-image)." },
      { type: "h2", text: "What does a local repair involve?" },
      { type: "p", text: "The principle has four steps, in any tool." },
      { type: "ul", items: [
        "Select the damaged area, with some margin around it",
        "Enlarge it so the tracer has more pixels to work with",
        "Trace the enlarged area with finer settings",
        "Replace the old shapes in that area with the new ones",
      ] },
      { type: "p", text: "Enlarging first is the trick: the tracer sees thin features as thicker, so it keeps them." },
      { type: "h2", text: "How do you do it by hand?" },
      { type: "p", text: "In a vector editor with a tracing function, such as [Inkscape's trace tool](https://inkscape.org/doc/tutorials/tracing/tutorial-tracing.html), the steps look like this:" },
      { type: "ul", items: [
        "Crop the damaged zone from the original image and enlarge it",
        "Trace the crop with finer settings",
        "Delete the damaged shapes in the main file",
        "Scale the new shapes back to size and align them on the original",
      ] },
      { type: "p", text: "It works, but alignment is fiddly, and every repair takes minutes. Repeat it five times and you have spent half an hour." },
      { type: "h2", text: "How does a tool make this faster?" },
      { type: "p", text: "VectoFix applies the same principle in one gesture. After the image is traced and compared with the original, you paint over what is damaged. The painted zone is enlarged, traced finely and merged back automatically, in about half a second to a second. A status line reports the gap before and after for the zone. You can undo any stroke, and several small strokes work better than one very large one." },
      { type: "p", text: "Two things to watch: each repair adds nodes, so look at the node count next to the fidelity score, and a zone that was already faithful will tell you so instead of changing." },
      { type: "h2", text: "How do you know the repair worked?" },
      { type: "p", text: "Compare the repaired zone with the original at the same zoom, flicking between the two. Check that neighbouring areas did not shift. Look at the node count. If the zone improved and the file is still comfortable to open, the repair worked." },
      { type: "h2", text: "Conclusion: repair the zone, keep the rest" },
      { type: "p", text: "Local repair respects the work already done. Whether by hand or with a tool, isolate, enlarge, re-trace and merge. You can try VectoFix with 3 full-resolution exports; Pro is a one-time €39. Read more in [how to fix a bad vectorization without starting over](/vectofix/blog/how-to-fix-a-bad-vectorization-without-starting-over) and the [introduction to VectoFix](/vectofix/blog/introducing-vectofix)." },
      { type: "p", text: "Going further: how to find the details worth repairing: [How to fix missing details in an SVG](/vectofix/blog/how-to-fix-missing-details-in-an-svg)." },
      { type: "p", text: "Related reading: [how to fix a vectorized logo](/vectofix/blog/how-to-fix-a-vectorized-logo), with measurements on global settings and local repair." },
    ],
    faq: [
      { q: "Can I fix part of a trace without redoing the rest?", a: "Yes: re-trace only the damaged zone at a finer scale and merge it back." },
      { q: "Why enlarge the zone before tracing?", a: "Enlarging gives the tracer more pixels, so thin features are kept instead of merged." },
      { q: "Does a local repair add nodes?", a: "Yes, a more faithful zone is heavier. Watch the node count." },
      { q: "Can I undo a repair?", a: "In VectoFix, yes: undo any stroke or restart from the original trace." },
      { q: "Does VectoFix upload my image?", a: "No. Everything runs locally on your computer." },
    ],
  }),

  make({
    slug: "reparer-un-trace-vectoriel-sans-retracer-toute-l-image",
    title: "Comment réparer un tracé vectoriel sans retracer toute l'image",
    metaTitle: "Réparer un tracé vectoriel sans tout retracer — VectoFix",
    description: "Un tracé raté ne demande pas de tout recommencer. Comment isoler la zone abîmée, la retracer à part et la fusionner, sans repasser quarante minutes à la plume.",
    date: "2026-11-27",
    author: "Équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Pour réparer un tracé vectoriel sans le refaire, repérez les zones abîmées, retracez seulement celles-ci à une échelle plus fine et fusionnez le résultat dans le fichier existant. Le reste du tracé, déjà bon, reste intact. Vous gagnez du temps et vous ne cassez pas ce qui marche." },
      { type: "p", text: "Vous avez lancé une vectorisation automatique et 90 % est correct. Une lettre fine a fusionné, une forme intérieure est bouchée, un bord est rugueux. Repartir de zéro avec de nouveaux réglages risque de dégrader les parties qui étaient bonnes. Cet article montre comment réparer localement, à la main et avec un outil. Pour l'étape de diagnostic, lisez [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique)." },
      { type: "h2", text: "Pourquoi retracer toute l'image est-il le mauvais réflexe ?" },
      { type: "p", text: "Les réglages globaux s'appliquent partout. Monter la précision pour sauver une lettre alourdit tout le fichier. La baisser pour nettoyer un coin bruité aplatit des détails ailleurs. Chaque essai déplace le problème au lieu de le résoudre, ce que nous expliquons dans [pourquoi un seul curseur ne peut pas tout réparer](/vectofix/blog/un-seul-curseur-ne-peut-pas-tout-reparer)." },
      { type: "h2", text: "En quoi consiste une réparation locale ?" },
      { type: "p", text: "Le principe tient en quatre étapes, dans n'importe quel outil." },
      { type: "ul", items: [
        "Sélectionner la zone abîmée, avec une marge autour",
        "L'agrandir pour que le vectoriseur ait plus de pixels à exploiter",
        "Vectoriser la zone agrandie avec des réglages plus fins",
        "Remplacer les anciennes formes de cette zone par les nouvelles",
      ] },
      { type: "p", text: "L'agrandissement est l'astuce : le vectoriseur voit les éléments fins plus épais, donc il les conserve." },
      { type: "h2", text: "Comment faire à la main ?" },
      { type: "p", text: "Dans un éditeur vectoriel avec une fonction de vectorisation, comme [l'outil de vectorisation d'Inkscape](https://inkscape.org/doc/tutorials/tracing/tutorial-tracing.html), les étapes sont les suivantes :" },
      { type: "ul", items: [
        "Recadrer la zone abîmée dans l'image d'origine et l'agrandir",
        "Vectoriser ce recadrage avec des réglages plus fins",
        "Supprimer les formes abîmées du fichier principal",
        "Remettre les nouvelles formes à l'échelle et les aligner sur l'original",
      ] },
      { type: "p", text: "Cela marche, mais l'alignement est délicat, et chaque réparation prend des minutes. Répétez cinq fois et vous avez passé une demi-heure." },
      { type: "h2", text: "En quoi un outil accélère-t-il le travail ?" },
      { type: "p", text: "VectoFix applique le même principe en un geste. Une fois l'image vectorisée et comparée à l'original, vous peignez sur ce qui est abîmé. La zone peinte est agrandie, vectorisée finement et refusionnée automatiquement, en une demi-seconde à une seconde. Un bandeau indique l'écart avant et après pour la zone. Vous pouvez annuler n'importe quel coup, et plusieurs petits coups fonctionnent mieux qu'un seul très grand." },
      { type: "p", text: "Deux points de vigilance : chaque réparation ajoute des nœuds, regardez donc le nombre de nœuds à côté du score de fidélité ; et une zone déjà fidèle vous le signale au lieu d'être modifiée." },
      { type: "h2", text: "Comment savoir que la réparation a fonctionné ?" },
      { type: "p", text: "Comparez la zone réparée à l'original au même zoom, en alternant entre les deux. Vérifiez que les zones voisines n'ont pas bougé. Regardez le nombre de nœuds. Si la zone s'est améliorée et que le fichier reste confortable à ouvrir, la réparation a fonctionné." },
      { type: "h2", text: "Conclusion : réparer la zone, garder le reste" },
      { type: "p", text: "La réparation locale respecte le travail déjà fait. À la main ou avec un outil : isoler, agrandir, retracer, fusionner. Vous pouvez essayer VectoFix avec 3 exports en pleine résolution ; Pro est un achat unique de 39 €. Pour aller plus loin, lisez [comment réparer une mauvaise vectorisation sans tout recommencer](/vectofix/blog/comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer) et la [présentation de VectoFix](/vectofix/blog/presentation-vectofix)." },
      { type: "p", text: "Pour aller plus loin : comment trouver les détails qui valent la peine d'être réparés : [corriger les détails manquants dans un SVG](/vectofix/blog/corriger-les-details-manquants-dans-un-svg)." },
      { type: "p", text: "À lire aussi : [comment corriger un logo vectorisé](/vectofix/blog/corriger-un-logo-vectorise), avec des mesures sur les réglages globaux et la réparation locale." },
    ],
    faq: [
      { q: "Peut-on corriger une partie d'un tracé sans refaire le reste ?", a: "Oui : retracez seulement la zone abîmée à une échelle plus fine et fusionnez-la." },
      { q: "Pourquoi agrandir la zone avant de la vectoriser ?", a: "L'agrandissement donne plus de pixels au vectoriseur : les éléments fins sont conservés au lieu d'être fusionnés." },
      { q: "Une réparation locale ajoute-t-elle des nœuds ?", a: "Oui, une zone plus fidèle est plus lourde. Surveillez le nombre de nœuds." },
      { q: "Peut-on annuler une réparation ?", a: "Dans VectoFix, oui : annulez n'importe quel coup ou repartez du tracé d'origine." },
      { q: "VectoFix envoie-t-il mon image quelque part ?", a: "Non. Tout fonctionne en local sur votre ordinateur." },
    ],
  }),

  make({
    slug: "why-small-details-disappear-when-you-convert-png-to-svg",
    title: "Why Small Details Disappear When You Convert PNG to SVG",
    metaTitle: "Small Details Lost in PNG to SVG: Measured Sizes — VectoFix",
    description: "Thin strokes, dots, small holes: how small a detail must be before a tracer drops it, what the speckle filter changes (measured from 0 to 12) and how to get them back without redoing everything.",
    image: {
      src: "/images/blog/vectofix-small-details-disappear-en.jpg",
      alt: "A test image with square dots and holes from 2 to 10 pixels: with a direct trace at the default speckle filter (4), the dots and holes of 2, 3 and 4 pixels vanish; after enlarging x3 before tracing, all of them are kept.",
    },
    date: "2026-11-30",
    author: "The VectoFix team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "Small details disappear because the tracer deliberately discards anything smaller than a threshold, the speckle filter. We measured it: at VectoFix's default setting, a dot or a hole 4 pixels across vanishes, one of 6 pixels stays, and a stroke 2 pixels wide disappears even when it is long. You can avoid it with a larger source, a carefully set filter and local repair." },
      { type: "p", text: "You converted a logo and the dot of an “i” is gone, or the hole inside an “e” has filled in. This is not random. For the general mechanism of detail loss, read [why your vectorized SVG lost detail](/vectofix/blog/why-your-vectorized-svg-lost-detail). Here we focus on one setting, the small-feature filter, with numbers." },
      { type: "h2", text: "Why does a tracer throw away things you can see?" },
      { type: "p", text: "A source image contains noise: compression dust, stray pixels, anti-aliasing. If the tracer turned every speck into a shape, the SVG would hold thousands of useless shapes. VectoFix uses the vtracer engine, which includes a clean-up step: areas smaller than a threshold are removed. In VectoFix this threshold is called “Speckle filter”, from 0 to 20, and defaults to 4. The catch: to the algorithm a real detail and a speck look alike, because both are small." },
      { type: "h2", text: "How small must a detail be before it disappears?" },
      { type: "p", text: "We built a clean black-on-white test image of 760 x 260 pixels: strokes 60 pixels long and 2 to 10 pixels wide, square dots 2 to 10 pixels across, and square holes of 2 to 10 pixels inside a 40-pixel black square. We traced it with the Flat preset, changing only the filter, then checked what is left in the SVG (an element counts as kept if at least half of its pixels are still there)." },
      { type: "ul", items: [
        "Filter 0: everything is kept, but the SVG holds 25 shapes",
        "Filter 2: 2-pixel strokes, dots and holes disappear (22 shapes)",
        "Filter 4, the default: dots and holes of 2, 3 and 4 pixels gone, those of 6 pixels and more stay; 2-pixel strokes gone, 3 pixels and more stay (18 shapes)",
        "Filter 8: only the 10-pixel dots and holes survive (14 shapes)",
        "Filter 12: no dot or hole survives, even at 10 pixels (12 shapes); strokes of 3 pixels and more stay",
      ] },
      { type: "p", text: "For square dots and holes the observed rule is simple: an element whose side is less than or equal to the filter value disappears. For strokes it is less obvious: a 2-pixel-wide stroke disappears as soon as the filter is 2, although it is 60 pixels long. This rule comes from a synthetic image with right angles; on a real logo with curves and anti-aliasing, allow a margin rather than an exact value." },
      { type: "h2", text: "Which details are most at risk?" },
      { type: "ul", items: [
        "Dots: the dot of an “i”, punctuation, small bullets",
        "Small counters, meaning the holes inside letters such as “a”, “e” or “o”, which fill in",
        "Thin strokes, especially 2 pixels wide or less in the source",
      ] },
      { type: "p", text: "Fine gaps between two shapes and shades that turn into a flat colour depend on other settings (Colours, Colour merging) that we did not measure here." },
      { type: "h2", text: "How do you prevent the loss before tracing?" },
      { type: "p", text: "The filter counts pixels of the traced image: the more pixels describe a detail, the more it clears the threshold. On our test image, enlarging the source three times before tracing, with the filter at 4, kept every element, down to the 2-pixel dots and holes (25 shapes). Three tips follow." },
      { type: "ul", items: [
        "Start from the largest version of the image you have: a clean PNG beats a heavily compressed JPG",
        "If you must enlarge, do it before tracing. Be careful: on a noisy or compressed source, enlarging can also create stray shapes. In our measurement on low-resolution logos, enlarging x3 helped at 64 pixels but added shapes and made the result worse at 400 pixels, as detailed in [how to vectorize a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)",
        "Lower the filter only on a clean source",
      ] },
      { type: "p", text: "That last point is the trap of filter 0. On a clean source it saves everything (25 shapes against 18 by default in our test). As soon as the source has anti-aliasing or compression fringes, it is the opposite: in our article on [SVG for Cricut](/vectofix/blog/svg-for-cricut-common-vectorization-problems), a demo logo rendered sharp at 600 pixels gave 2,063 shapes at filter 0 against 5 at filter 4. If the excess of tiny shapes is what bothers you, read [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg)." },
      { type: "h2", text: "How do you recover a detail that is already gone?" },
      { type: "p", text: "Changing the filter to save one dot applies to the whole image: noise comes back everywhere. In VectoFix that change also forces a full re-trace (the “Apply these settings” button, a few seconds). The local approach is safer. You keep the “Damage map” view, which shows in red where the SVG departs from the original, and you hold Space to compare with the original. Then, with the Brush, you paint over the missing detail: the zone is re-traced enlarged, up to three times, which lifts it above the threshold, then merged back into the rest. The full method is in [how to repair a vector trace without re-tracing the entire image](/vectofix/blog/how-to-repair-a-vector-trace-without-re-tracing-the-entire-image) and in [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization). Each repair adds nodes: watch the node count next to the fidelity score." },
      { type: "h2", text: "When is it better to accept the loss?" },
      { type: "p", text: "Some details are not worth keeping: the grain of a scan, a dust speck, an anti-aliasing fringe. The rule: keep what carries meaning (letters, dots, logo features) and let the rest go. If the image is a photo with delicate texture, ask whether vector is the right format; our article on [why a PNG conversion does not look like the original](/vectofix/blog/why-png-to-svg-conversion-doesnt-look-like-the-original) discusses the limits." },
      { type: "h2", text: "Conclusion: set the filter with a number in mind, repair the exceptions" },
      { type: "p", text: "The filter protects you from noise but cannot tell a dot from a speck: in our measurements, the default of 4 removes elements of 4 pixels and less. Start from a larger source, lower the filter only on a clean source and repair the exceptions locally. You can try VectoFix with 3 full-resolution exports; Pro is a one-time €39. To discover the tool, read the [introduction to VectoFix](/vectofix/blog/introducing-vectofix)." },
      { type: "p", text: "Related reading: when to trace automatically, by hand or with a local repair, with measurements, is covered in [automatic vectorization vs manual tracing](/vectofix/blog/automatic-vectorization-vs-manual-tracing)." },
      { type: "p", text: "Going further: the zones the score hides, and how to find them: [How to fix missing details in an SVG](/vectofix/blog/how-to-fix-missing-details-in-an-svg)." },
    ],
    faq: [
      { q: "Why did the thin lines in my logo disappear?", a: "They fell below the speckle filter threshold. In our test with the default (4), a stroke 2 pixels wide vanishes while a 3-pixel stroke stays." },
      { q: "Should I set the speckle filter to 0?", a: "Only on a clean source. As soon as there is anti-aliasing or compression, every fringe becomes a shape: 2,063 shapes against 5 on a demo logo in one of our tests." },
      { q: "Does a bigger source image help?", a: "Yes: more pixels describe a detail, so it clears the threshold. On a noisy source, though, enlarging can add stray shapes." },
      { q: "Can I keep fine details without making the whole file heavier?", a: "Yes, by repairing only the zones that need it instead of lowering the filter everywhere. Each repair adds nodes, so keep an eye on them." },
      { q: "Does VectoFix send my image anywhere?", a: "No. It reads your image and produces a separate SVG, locally on your computer." },
    ],
  }),

  make({
    slug: "pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg",
    title: "Pourquoi les petits détails disparaissent quand on convertit un PNG en SVG",
    metaTitle: "Petits détails perdus en PNG vers SVG : taille mesurée — VectoFix",
    description: "Traits fins, points, petits trous : à partir de quelle taille un vectoriseur les supprime, ce que change le filtre parasites (mesuré de 0 à 12) et comment les récupérer sans tout refaire.",
    image: {
      src: "/images/blog/vectofix-petits-details-disparaissent-fr.jpg",
      alt: "Une image de test avec des points et des trous carrés de 2 à 10 pixels : au tracé direct avec le filtre parasites par défaut (4), les points et trous de 2, 3 et 4 pixels disparaissent ; après agrandissement x3 avant le tracé, tous sont conservés.",
    },
    date: "2026-11-30",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Les petits détails disparaissent parce que le vectoriseur écarte volontairement tout ce qui est plus petit qu'un seuil, le « filtre parasites ». Nous l'avons mesuré : avec le réglage par défaut de VectoFix, un point ou un trou de 4 pixels de côté disparaît, un de 6 pixels reste, et un trait de 2 pixels de large s'efface même s'il est long. On l'évite avec une source plus grande, un filtre réglé avec soin et une réparation locale." },
      { type: "p", text: "Vous avez converti un logo et le point d'un « i » a disparu, ou le trou d'un « e » s'est bouché. Ce n'est pas aléatoire. Pour le mécanisme général de la perte de détail, lisez [pourquoi votre SVG vectorisé a perdu du détail](/vectofix/blog/pourquoi-votre-svg-vectorise-a-perdu-du-detail). Ici, nous nous concentrons sur un seul réglage, le filtre des petits éléments, avec des chiffres." },
      { type: "h2", text: "Pourquoi un vectoriseur jette-t-il des éléments qu'on voit à l'œil nu ?" },
      { type: "p", text: "Une image source contient du bruit : poussière de compression, pixels isolés, crénelage. Si le vectoriseur transformait chaque tache en forme, le SVG contiendrait des milliers de formes inutiles. VectoFix s'appuie sur le moteur vtracer, qui comporte une étape de nettoyage : les zones plus petites qu'un seuil sont supprimées. Dans VectoFix, ce seuil s'appelle « Filtre parasites », de 0 à 20, et vaut 4 par défaut. Le problème : pour l'algorithme, un vrai détail et une poussière se ressemblent, car les deux sont petits." },
      { type: "h2", text: "À partir de quelle taille un détail disparaît-il ?" },
      { type: "p", text: "Nous avons construit une image de test propre, noire sur blanc, de 760 x 260 pixels : des traits de 60 pixels de long et de 2 à 10 pixels de large, des points carrés de 2 à 10 pixels de côté, et des trous carrés de 2 à 10 pixels dans un carré noir de 40 pixels. Nous l'avons tracée avec le préréglage Aplats en changeant seulement le filtre, puis nous avons regardé ce qui reste dans le SVG (un élément est jugé conservé si la moitié au moins de ses pixels est encore là)." },
      { type: "ul", items: [
        "Filtre 0 : tout est conservé, mais le SVG compte 25 formes",
        "Filtre 2 : les traits de 2 pixels et les points et trous de 2 pixels disparaissent (22 formes)",
        "Filtre 4, le défaut : points et trous de 2, 3 et 4 pixels disparus, ceux de 6 pixels et plus restent ; traits de 2 pixels disparus, ceux de 3 pixels et plus restent (18 formes)",
        "Filtre 8 : seuls les points et trous de 10 pixels survivent (14 formes)",
        "Filtre 12 : aucun point ni trou, même de 10 pixels, ne survit (12 formes) ; les traits de 3 pixels et plus restent",
      ] },
      { type: "p", text: "Pour les points et les trous carrés, la règle observée est simple : un élément dont le côté est inférieur ou égal à la valeur du filtre disparaît. Pour les traits, c'est moins évident : un trait de 2 pixels de large disparaît dès que le filtre vaut 2, bien qu'il mesure 60 pixels de long. Cette règle vient d'une image synthétique à angles droits ; sur un vrai logo aux courbes et au crénelage, comptez avec une marge, pas avec une valeur exacte." },
      { type: "h2", text: "Quels détails sont les plus exposés ?" },
      { type: "ul", items: [
        "Les points : le point d'un « i », les points de ponctuation, les petites puces",
        "Les petites contreformes, c'est-à-dire les trous à l'intérieur des lettres comme « a », « e » ou « o », qui se bouchent",
        "Les traits fins, surtout ceux de 2 pixels de large ou moins sur la source",
      ] },
      { type: "p", text: "Les écarts fins entre deux formes et les nuances qui deviennent un aplat dépendent d'autres réglages (Couleurs, Fusion des teintes) que nous n'avons pas mesurés ici." },
      { type: "h2", text: "Comment éviter la perte avant de vectoriser ?" },
      { type: "p", text: "Le filtre compte en pixels de l'image tracée : plus le détail est décrit par de nombreux pixels, plus il passe au-dessus du seuil. Sur notre image de test, agrandir la source trois fois avant le tracé, avec le filtre à 4, a conservé tous les éléments, jusqu'aux points et trous de 2 pixels (25 formes). Trois conseils en découlent." },
      { type: "ul", items: [
        "Partez de la plus grande version de l'image dont vous disposez : un PNG propre vaut mieux qu'un JPG très compressé",
        "Si vous devez agrandir, faites-le avant le tracé. Attention : sur une source bruitée ou compressée, l'agrandissement peut aussi faire apparaître des formes parasites. Dans notre mesure sur les logos basse résolution, agrandir x3 a aidé à 64 pixels mais a ajouté des formes et dégradé le résultat à 400 pixels, comme détaillé dans [vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)",
        "Ne baissez le filtre que sur une source propre",
      ] },
      { type: "p", text: "Ce dernier point est le piège du filtre à 0. Sur une source propre, il sauve tout (25 formes contre 18 par défaut dans notre test). Dès que la source a des franges de crénelage ou de compression, c'est l'inverse : dans notre article sur le [SVG pour Cricut](/vectofix/blog/svg-pour-cricut-problemes-de-vectorisation-courants), un logo de démo rendu net à 600 pixels donnait 2 063 formes à filtre 0 contre 5 à filtre 4. Si c'est l'excès de petites formes qui vous gêne, lisez [corriger les petites formes et artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg)." },
      { type: "h2", text: "Comment récupérer un détail déjà perdu ?" },
      { type: "p", text: "Changer le filtre pour sauver un point vaut pour toute l'image : le bruit revient partout. Dans VectoFix, ce changement impose en plus de tout retracer (bouton « Appliquer ces réglages », plusieurs secondes). L'approche locale est plus sûre. Vous gardez la vue « Carte des dégradations », qui montre en rouge où le SVG s'écarte de l'original, et vous maintenez Espace pour comparer avec l'original. Puis, avec le Pinceau, vous peignez sur le détail manquant : la zone est retracée agrandie, jusqu'à trois fois, ce qui la fait passer au-dessus du seuil, puis fusionnée au reste. La méthode complète est dans [réparer un tracé vectoriel sans retracer toute l'image](/vectofix/blog/reparer-un-trace-vectoriel-sans-retracer-toute-l-image) et dans [corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique). Chaque réparation ajoute des nœuds : regardez leur nombre à côté du score de fidélité." },
      { type: "h2", text: "Quand vaut-il mieux accepter la perte ?" },
      { type: "p", text: "Certains détails ne valent pas d'être gardés : le grain d'un scan, une poussière, une frange de crénelage. La règle : gardez ce qui porte du sens (lettres, points, éléments du logo) et laissez le reste. Si l'image est une photo à la texture délicate, demandez-vous si le vectoriel est le bon format ; notre article sur [pourquoi une conversion PNG ne ressemble pas à l'original](/vectofix/blog/pourquoi-conversion-png-svg-ne-ressemble-pas-a-l-original) en discute les limites." },
      { type: "h2", text: "Conclusion : régler le filtre avec une valeur en tête, réparer les exceptions" },
      { type: "p", text: "Le filtre protège du bruit mais ne distingue pas un point d'une poussière : sur nos mesures, le défaut de 4 supprime les éléments de 4 pixels et moins. Partez d'une source plus grande, ne baissez le filtre que sur une source propre et réparez les exceptions localement. Vous pouvez essayer VectoFix avec 3 exports en pleine résolution ; Pro est un achat unique de 39 €. Pour découvrir l'outil, lisez la [présentation de VectoFix](/vectofix/blog/presentation-vectofix)." },
      { type: "p", text: "À lire aussi : quand vectoriser automatiquement, tracer à la main ou réparer localement, avec des mesures, est traité dans [vectorisation automatique ou traçage manuel](/vectofix/blog/vectorisation-automatique-ou-tracage-manuel)." },
      { type: "p", text: "Pour aller plus loin : les zones que la note masque, et comment les trouver : [corriger les détails manquants dans un SVG](/vectofix/blog/corriger-les-details-manquants-dans-un-svg)." },
    ],
    faq: [
      { q: "Pourquoi les lignes fines de mon logo ont-elles disparu ?", a: "Elles sont passées sous le seuil du filtre parasites. Dans notre test avec le défaut (4), un trait de 2 pixels de large disparaît, un trait de 3 pixels reste." },
      { q: "Faut-il baisser le filtre parasites à 0 ?", a: "Seulement sur une source propre. Dès qu'il y a du crénelage ou de la compression, chaque frange devient une forme : 2 063 formes contre 5 sur un logo de démo dans un de nos tests." },
      { q: "Une image source plus grande aide-t-elle ?", a: "Oui : plus de pixels décrivent un détail, donc il passe au-dessus du seuil. Sur une source bruitée, l'agrandissement peut toutefois ajouter des formes parasites." },
      { q: "Peut-on garder les détails fins sans alourdir tout le fichier ?", a: "Oui, en réparant seulement les zones qui le demandent au lieu de baisser le filtre partout. Chaque réparation ajoute des nœuds, à surveiller." },
      { q: "VectoFix envoie-t-il mon image quelque part ?", a: "Non. Il lit votre image et produit un SVG séparé, en local sur votre ordinateur." },
    ],
  }),

  make({
    slug: "automatic-vectorization-vs-manual-tracing",
    title: "Automatic Vectorization vs Manual Tracing: When Should You Use Each?",
    metaTitle: "Automatic vs manual vectorization: a measured decision grid — VectoFix",
    description: "Automatic, manual or hybrid? A decision grid built on three measured cases: what a local repair gains on each source, and what it costs in nodes.",
    date: "2026-12-09",
    author: "The VectoFix team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "Use automatic vectorization when the source is clean and the shapes are flat. Trace by hand when a small mark must be geometrically perfect or the source is too poor to read. Use the hybrid route, tracing automatically and then repairing only the damaged zones, when most of the result is right but a few areas are not. We measured the hybrid route on three images: it gains a lot on a damaged source, almost nothing on a clean logo, and it always adds nodes." },
      { type: "p", text: "Designers have argued about this for years, and both camps are right in different situations. One limit first: we did not time manual tracing, because neither VectoFix nor VectorPop has a pen tool, so what follows about manual work is general practice, not our measurement. What we did measure is the automatic route and the local repair. For the broader methods, see our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide)." },
      { type: "h2", text: "What does automatic vectorization do well?" },
      { type: "p", text: "An automatic tracer groups pixels into zones of similar colour and fits curves around them. VectoFix relies on the vtracer engine; [Inkscape](https://inkscape.org) has its own bitmap tracing. It is fast, repeatable and good on:" },
      { type: "ul", items: [
        "Flat-colour logos and icons",
        "Line art and black-and-white drawings",
        "Large lettering on a decent source",
        "Batches of similar images, with the same settings for all",
      ] },
      { type: "p", text: "It struggles with thin strokes, small counters, subtle gradients and noisy sources. We measured the first two in [why small details disappear when you convert PNG to SVG](/vectofix/blog/why-small-details-disappear-when-you-convert-png-to-svg)." },
      { type: "h2", text: "What does manual tracing do well?" },
      { type: "p", text: "Manual tracing means redrawing the shapes with a pen tool. You decide every node: exact circles, straight lines, symmetry, the fewest nodes possible. It is the right call when:" },
      { type: "ul", items: [
        "The mark is small and important, such as a brand logo",
        "Exact geometry or symmetry matters",
        "The source is too poor for a tracer to read, for instance a logo of 64 pixels",
        "The file will be cut or engraved and every node counts",
      ] },
      { type: "p", text: "The cost is your time and your skill with the pen tool. It depends on the logo, and we have no figure to give you." },
      { type: "h2", text: "What does the hybrid route gain, and what does it cost?" },
      { type: "p", text: "We took three sources and traced each with the Flat preset (called Aplats in the French interface) at default settings. The error is the mean absolute difference, from 0 to 255, between the rendered SVG and the source image. Then we applied one Brush stroke, in the default Faithful mode, on the most damaged ninth of the image, and measured again." },
      { type: "ul", items: [
        "A, the demo logo as a clean 600-pixel PNG: error 0.97 with 4 shapes and 56 nodes. After the stroke: 2.30 to 2.18 in the zone, 0.97 to 0.95 overall, but 94 shapes and 657 nodes",
        "B, the same logo shrunk to 200 pixels and saved as JPEG at quality 40: error 6.67 with 48 shapes and 323 nodes. After the stroke: 12.09 to 6.71 in the zone, 6.67 to 5.91 overall, 275 shapes and 2,065 nodes, in 0.2 second",
        "C, a computer-generated desktop wallpaper 800 pixels wide: error 12.10 with 474 shapes and 4,223 nodes. After the stroke: 17.85 to 8.31 in the zone, 12.10 to 10.98 overall, 14,979 nodes, in 1.5 seconds",
      ] },
      { type: "p", text: "Three lessons come out of it. On the clean logo, repairing is pointless: the automatic trace was already faithful, and the stroke multiplied the nodes by twelve for a gain of two hundredths. On the damaged source, the error in the repaired zone roughly halves in a fraction of a second. And every stroke adds nodes, which matters for cutting machines, as we explain in [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines). These three images are not a benchmark: read the figures as orders of magnitude, not as guarantees." },
      { type: "p", text: "Case C also shows a limit of vector itself: after the repair the error is still 10.98, because a picture made of continuous tones does not become a clean vector, only a poster effect." },
            { type: "h2", text: "How far should the repair go: mode, number of strokes, or the filter?" },
      { type: "p", text: "On source B, the damaged JPEG, we pushed the measurement further. First the mode: the same stroke in Light mode brings the error in the zone from 12.09 to 7.16 and the whole image from 6.67 to 5.97, with 1,438 nodes, against 6.71, 5.91 and 2,065 nodes in Faithful mode. Light gives up a little fidelity for about 30 percent fewer nodes." },
      { type: "p", text: "Then the number of strokes, each on the most damaged remaining ninth of the image:" },
      { type: "ul", items: [
        "No stroke: error 6.67, 323 nodes",
        "One stroke: 5.91, 2,065 nodes",
        "Two strokes: 5.49, 2,856 nodes",
        "Three strokes: 5.32, 3,500 nodes",
      ] },
      { type: "p", text: "Each stroke gains less than the previous one while the file keeps growing: three strokes lower the error by about a fifth and multiply the nodes by almost eleven. Finally the other lever, the speckle filter, which acts on the whole image and forces a full re-trace. On the same source it gave: filter 4 (default) 6.67, 48 shapes and 323 nodes; filter 0, 5.86, 852 shapes and 1,109 nodes; filter 8, 7.01, 15 shapes and 171 nodes. Filter 0 reaches about the error of one stroke with fewer nodes, but with 852 shapes, most of them specks of compression noise: fidelity measured on average does not tell you whether the file is clean enough to cut. Measure on your own image, and stop when the gain no longer justifies the nodes." },
      { type: "h2", text: "How do you choose? A decision grid" },
      { type: "ul", items: [
        "Flat logo, clean PNG: automatic, then check at high zoom. In test A the error is under 1 on a scale of 255",
        "Flat logo from a small or compressed source, like B: first look for a better source; otherwise trace automatically and repair only the zones that matter",
        "Very small mark that must be perfect: manual",
        "Source too poor to read: read [how to vectorize a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details), then consider redrawing",
        "Photo or heavy gradients, like C: keep a raster file, or accept a poster effect",
        "Many similar files: automatic, with the same settings for the whole batch",
      ] },
      { type: "h2", text: "What should you check at the end, whatever the route?" },
      { type: "p", text: "Check the same three things every time: fidelity to the original at high zoom, the node count, and closed, clean shapes if the file will be cut. VectoFix shows the fidelity and the node count side by side, a Damage map in red where the SVG departs from the original, and lets you hold Space to compare. The idea is explained in [what vector repair is](/vectofix/blog/what-is-vector-repair-guide-to-vector-qa), and the repair gesture in [how to repair a vector trace without re-tracing the entire image](/vectofix/blog/how-to-repair-a-vector-trace-without-re-tracing-the-entire-image)." },
      { type: "h2", text: "Conclusion: automatic first, precision where it counts" },
      { type: "p", text: "Start automatic: on a clean flat logo you will rarely need more. Repair locally when the source is damaged and the zone matters, and keep an eye on the nodes. Draw by hand only the marks that must be perfect. You can try VectoFix with 3 full-resolution exports; Pro is a one-time €39. To discover the tool, read the [introduction to VectoFix](/vectofix/blog/introducing-vectofix)." },
      { type: "p", text: "Related reading: [how to reduce SVG nodes without losing important details](/vectofix/blog/how-to-reduce-svg-nodes-without-losing-important-details), with measurements on simplification." },
      { type: "p", text: "On the same subject: [why logo vectorization often produces bad results](/vectofix/blog/why-logo-vectorization-often-produces-bad-results), with measurements on letters and colours." },
    ],
    faq: [
      { q: "Is manual tracing better than automatic?", a: "Not always. It gives full control over nodes and geometry but costs time and skill. Automatic is fast and, on a clean flat logo, already faithful: an error under 1 on 255 in our test." },
      { q: "Can automatic vectorization be used for professional work?", a: "Yes, on a clean source and with a check at the end. On a damaged source, repair the zones that matter locally." },
      { q: "What is a hybrid workflow?", a: "Trace automatically, then correct only the zones that are wrong. In our test it roughly halved the error in the repaired zone on damaged sources, but added nodes." },
      { q: "Which images should not be vectorized?", a: "Photos and heavy gradients: in our test the error stayed high even after a repair. Keep a raster file for those." },
      { q: "Faithful or Light mode for a repair?", a: "In our test on a damaged JPEG, Light mode gave a slightly higher error (5.97 against 5.91 overall) with about 30 percent fewer nodes. Choose Light when the file will be cut or when the node count matters." },
      { q: "How do I choose quickly?", a: "Look at the source quality, the size of the mark and the final use, then follow the decision grid above." },
    ],
  }),

  make({
    slug: "vectorisation-automatique-ou-tracage-manuel",
    title: "Vectorisation automatique ou traçage manuel : quand utiliser chacun ?",
    metaTitle: "Vectorisation automatique ou manuelle : grille de décision mesurée — VectoFix",
    description: "Automatique, manuel ou hybride ? Une grille de décision fondée sur trois cas mesurés : ce que gagne une réparation locale selon la source, et ce qu'elle coûte en nœuds.",
    date: "2026-12-09",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Utilisez la vectorisation automatique quand la source est propre et les formes en aplats. Tracez à la main quand une petite marque doit avoir une géométrie parfaite ou que la source est trop pauvre pour être lue. Utilisez la voie hybride, c'est-à-dire vectoriser automatiquement puis réparer seulement les zones abîmées, quand l'essentiel du résultat est bon mais que quelques zones ne le sont pas. Nous avons mesuré la voie hybride sur trois images : elle gagne beaucoup sur une source abîmée, presque rien sur un logo propre, et elle ajoute toujours des nœuds." },
      { type: "p", text: "Les graphistes en débattent depuis des années, et les deux camps ont raison selon la situation. Une limite d'abord : nous n'avons pas chronométré le traçage manuel, car ni VectoFix ni VectorPop n'ont d'outil plume ; ce qui suit sur le manuel relève donc de la pratique générale, pas de notre mesure. Ce que nous avons mesuré, c'est la voie automatique et la réparation locale. Pour les méthodes en général, voyez notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet)." },
      { type: "h2", text: "Que fait bien la vectorisation automatique ?" },
      { type: "p", text: "Un vectoriseur automatique regroupe les pixels en zones de couleur proche et ajuste des courbes autour. VectoFix s'appuie sur le moteur vtracer ; [Inkscape](https://inkscape.org) a sa propre vectorisation de bitmap. C'est rapide, reproductible et efficace sur :" },
      { type: "ul", items: [
        "Les logos et icônes en aplats",
        "Le dessin au trait et le noir et blanc",
        "Les grandes lettres sur une source correcte",
        "Les lots d'images similaires, avec les mêmes réglages pour tous",
      ] },
      { type: "p", text: "Elle peine sur les traits fins, les petites contreformes, les dégradés subtils et les sources bruitées. Nous avons mesuré les deux premiers cas dans [pourquoi les petits détails disparaissent quand on convertit un PNG en SVG](/vectofix/blog/pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg)." },
      { type: "h2", text: "Que fait bien le traçage manuel ?" },
      { type: "p", text: "Le traçage manuel consiste à redessiner les formes avec l'outil plume. Vous décidez de chaque nœud : cercles exacts, lignes droites, symétrie, le moins de nœuds possible. C'est le bon choix quand :" },
      { type: "ul", items: [
        "La marque est petite et importante, comme un logo de marque",
        "La géométrie exacte ou la symétrie compte",
        "La source est trop pauvre pour qu'un vectoriseur la lise, par exemple un logo de 64 pixels",
        "Le fichier sera découpé ou gravé et chaque nœud compte",
      ] },
      { type: "p", text: "Le coût, c'est votre temps et votre maîtrise de la plume. Il dépend du logo, et nous n'avons pas de chiffre à vous donner." },
      { type: "h2", text: "Que gagne la voie hybride, et que coûte-t-elle ?" },
      { type: "p", text: "Nous avons pris trois sources et tracé chacune avec le préréglage Aplats aux réglages par défaut. L'écart est la différence absolue moyenne, de 0 à 255, entre le SVG rendu et l'image source. Puis nous avons posé un coup de Pinceau, en mode Fidèle par défaut, sur le neuvième le plus abîmé de l'image, et remesuré." },
      { type: "ul", items: [
        "A, le logo de démo en PNG propre de 600 pixels : écart 0,97 avec 4 formes et 56 nœuds. Après le coup : 2,30 à 2,18 dans la zone, 0,97 à 0,95 au total, mais 94 formes et 657 nœuds",
        "B, le même logo réduit à 200 pixels et enregistré en JPEG qualité 40 : écart 6,67 avec 48 formes et 323 nœuds. Après le coup : 12,09 à 6,71 dans la zone, 6,67 à 5,91 au total, 275 formes et 2 065 nœuds, en 0,2 seconde",
        "C, un fond d'écran de synthèse de 800 pixels de large : écart 12,10 avec 474 formes et 4 223 nœuds. Après le coup : 17,85 à 8,31 dans la zone, 12,10 à 10,98 au total, 14 979 nœuds, en 1,5 seconde",
      ] },
      { type: "p", text: "Trois leçons en sortent. Sur le logo propre, réparer ne sert à rien : le tracé automatique était déjà fidèle, et le coup a multiplié les nœuds par douze pour un gain de deux centièmes. Sur la source abîmée, l'écart dans la zone réparée est à peu près divisé par deux en une fraction de seconde. Et chaque coup ajoute des nœuds, ce qui compte pour les machines de découpe, comme nous l'expliquons dans [pourquoi trop de nœuds dans un SVG posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe). Ces trois images ne sont pas un banc d'essai : lisez les chiffres comme des ordres de grandeur, pas comme des garanties." },
      { type: "p", text: "Le cas C montre aussi une limite du vectoriel lui-même : après la réparation, l'écart reste de 10,98, car une image en tons continus ne devient pas un vecteur propre, seulement un effet d'affiche." },
            { type: "h2", text: "Jusqu'où aller dans la réparation : mode, nombre de coups ou filtre ?" },
      { type: "p", text: "Sur la source B, le JPEG abîmé, nous avons poussé la mesure. D'abord le mode : le même coup en mode Léger ramène l'écart de la zone de 12,09 à 7,16 et celui de l'image entière de 6,67 à 5,97, avec 1 438 nœuds, contre 6,71, 5,91 et 2 065 nœuds en mode Fidèle. Le mode Léger cède un peu de fidélité pour environ 30 % de nœuds en moins." },
      { type: "p", text: "Ensuite le nombre de coups, chacun sur le neuvième le plus abîmé restant de l'image :" },
      { type: "ul", items: [
        "Aucun coup : écart 6,67, 323 nœuds",
        "Un coup : 5,91, 2 065 nœuds",
        "Deux coups : 5,49, 2 856 nœuds",
        "Trois coups : 5,32, 3 500 nœuds",
      ] },
      { type: "p", text: "Chaque coup gagne moins que le précédent alors que le fichier continue de grossir : trois coups baissent l'écart d'environ un cinquième et multiplient les nœuds par près de onze. Reste l'autre levier, le filtre parasites, qui agit sur toute l'image et impose de tout retracer. Sur la même source, il a donné : filtre 4 (défaut) 6,67, 48 formes et 323 nœuds ; filtre 0, 5,86, 852 formes et 1 109 nœuds ; filtre 8, 7,01, 15 formes et 171 nœuds. Le filtre 0 atteint à peu près l'écart d'un coup avec moins de nœuds, mais avec 852 formes, en grande partie des poussières de compression : la fidélité moyenne ne dit pas si le fichier est assez propre pour être découpé. Mesurez sur votre propre image, et arrêtez-vous quand le gain ne justifie plus les nœuds." },
      { type: "h2", text: "Comment choisir ? Une grille de décision" },
      { type: "ul", items: [
        "Logo en aplats, PNG propre : automatique, puis contrôle à fort zoom. Dans le test A, l'écart est inférieur à 1 sur 255",
        "Logo en aplats issu d'une source petite ou compressée, comme B : cherchez d'abord une meilleure source ; sinon vectorisez automatiquement et réparez seulement les zones qui comptent",
        "Très petite marque qui doit être parfaite : manuel",
        "Source trop pauvre pour être lue : lisez [vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details), puis envisagez de le redessiner",
        "Photo ou dégradés marqués, comme C : gardez un fichier matriciel, ou acceptez un effet d'affiche",
        "Beaucoup de fichiers similaires : automatique, avec les mêmes réglages pour tout le lot",
      ] },
      { type: "h2", text: "Que vérifier à la fin, quelle que soit la voie ?" },
      { type: "p", text: "Vérifiez toujours les mêmes trois points : la fidélité à l'original à fort zoom, le nombre de nœuds, et des formes fermées et propres si le fichier sera découpé. VectoFix affiche côte à côte la fidélité et le nombre de nœuds, une Carte des dégradations en rouge là où le SVG s'écarte de l'original, et vous laisse maintenir Espace pour comparer. L'idée est expliquée dans [ce qu'est la réparation vectorielle](/vectofix/blog/qu-est-ce-que-la-reparation-vectorielle-guide-vector-qa), et le geste de réparation dans [réparer un tracé vectoriel sans retracer toute l'image](/vectofix/blog/reparer-un-trace-vectoriel-sans-retracer-toute-l-image)." },
      { type: "h2", text: "Conclusion : l'automatique d'abord, la précision là où elle compte" },
      { type: "p", text: "Commencez par l'automatique : sur un logo propre en aplats, vous aurez rarement besoin de plus. Réparez localement quand la source est abîmée et que la zone compte, en surveillant les nœuds. Ne dessinez à la main que les marques qui doivent être parfaites. Vous pouvez essayer VectoFix avec 3 exports en pleine résolution ; Pro est un achat unique de 39 €. Pour découvrir l'outil, lisez la [présentation de VectoFix](/vectofix/blog/presentation-vectofix)." },
      { type: "p", text: "À lire aussi : [comment réduire les nœuds d'un SVG sans perdre les détails importants](/vectofix/blog/reduire-les-noeuds-d-un-svg-sans-perdre-les-details-importants), avec des mesures sur la simplification." },
      { type: "p", text: "Sur le même sujet : [pourquoi la vectorisation de logo donne souvent de mauvais résultats](/vectofix/blog/pourquoi-la-vectorisation-de-logo-donne-souvent-de-mauvais-resultats), avec des mesures sur les lettres et les couleurs." },
    ],
    faq: [
      { q: "Le traçage manuel est-il meilleur que l'automatique ?", a: "Pas toujours. Il donne un contrôle total sur les nœuds et la géométrie, mais coûte du temps et du savoir-faire. L'automatique est rapide et, sur un logo propre en aplats, déjà fidèle : un écart inférieur à 1 sur 255 dans notre test." },
      { q: "La vectorisation automatique convient-elle au travail professionnel ?", a: "Oui, sur une source propre et avec un contrôle à la fin. Sur une source abîmée, réparez localement les zones qui comptent." },
      { q: "Qu'est-ce qu'un flux hybride ?", a: "Vectoriser automatiquement, puis corriger uniquement les zones fausses. Dans notre test, cela a à peu près divisé par deux l'écart dans la zone réparée sur les sources abîmées, mais en ajoutant des nœuds." },
      { q: "Quelles images ne faut-il pas vectoriser ?", a: "Les photos et les dégradés marqués : dans notre test, l'écart est resté élevé même après réparation. Gardez un fichier matriciel pour celles-ci." },
      { q: "Mode Fidèle ou Léger pour une réparation ?", a: "Dans notre test sur un JPEG abîmé, le mode Léger a donné un écart un peu plus élevé (5,97 contre 5,91 au total) avec environ 30 % de nœuds en moins. Choisissez Léger si le fichier sera découpé ou si le nombre de nœuds compte." },
      { q: "Comment choisir rapidement ?", a: "Regardez la qualité de la source, la taille de la marque et l'usage final, puis suivez la grille de décision ci-dessus." },
    ],
  }),

  make({
    slug: "how-to-fix-missing-details-in-an-svg",
    title: "How to Fix Missing Details in an SVG",
    metaTitle: "Missing details in an SVG: how to find and fix them — VectoFix",
    description: "Filled-in letters, vanished dots and thin lines: how to spot what is missing in an SVG (the fidelity score is not enough, with measurements) and restore it without bloating the file.",
    date: "2026-12-11",
    author: "The VectoFix team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "To fix missing details in an SVG, first locate exactly what is missing by comparing it with the original at high zoom, then re-trace only those zones at a finer scale. Do not rely on the fidelity score alone: in our test, a trace that had lost 7 of 18 details still scored 99.5 out of 100. Restoring a detail with a global setting usually costs more than it gives, since it adds weight to the whole file." },
      { type: "p", text: "An SVG can be missing details in several ways: a letter whose inner space has filled in, a thin line that vanished, a dot that was erased, two close shapes fused into one, a highlight that turned flat. Before fixing, you need to see them. This article gives a method for finding and restoring them, in the logic of [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization)." },
      { type: "h2", text: "How do you find what is missing?" },
      { type: "p", text: "Do not rely on your eye alone: the brain fills in familiar shapes, and a 3-pixel dot can vanish without anyone noticing. Three habits help:" },
      { type: "ul", items: [
        "put the original and the SVG at the same size and flick between them at high zoom. In VectoFix, holding the Space key shows the original;",
        "look first at lettering, small icons, dots and areas of fine texture: that is where detail is lost first;",
        "open the “Damage” view: it shows the original dimmed and highlights in red the places where the SVG departs from it (the per-pixel gap is amplified three times to make it visible).",
      ] },
      { type: "p", text: "A useful rule of thumb: if almost the whole image turns red, the problem is probably not a local missing detail but an image that does not suit vectorization, such as a painted rendering or a photo. A missing detail shows up as a small isolated red spot." },
      { type: "h2", text: "Why is the fidelity score not enough?" },
      { type: "p", text: "This is the trap we measured. The fidelity score is an average over the whole image: a tiny detail weighs almost nothing in it. We reused the test image from [an earlier article](/vectofix/blog/why-small-details-disappear-when-you-convert-png-to-svg): 760 × 260 pixels, black on white, with 18 small elements (6 lines, 6 dots, 6 holes in discs, from 2 to 10 pixels), traced with the Flat preset and the Speckle filter at successive values. Results:" },
      { type: "ul", items: [
        "Filter at 0: no detail lost, mean gap 0.00;",
        "Filter at 4 (the default): 7 details lost out of 18, yet only 0.09% of pixels exceed the damage threshold and the mean gap is 1.19 out of 255, a fidelity of about 99.5 out of 100;",
        "Filter at 8: 11 details lost, 0.19% of pixels flagged;",
        "Filter at 12: 13 details lost, 0.29% of pixels flagged.",
      ] },
      { type: "p", text: "Each lost detail has a gap of 240 to 255 out of 255: it is perfectly visible in the Damage view, bright red. But it is only a handful of pixels, so the score stays excellent. Likewise, the list of zones VectoFix suggests (a 16 × 16 block grid, at most six zones, with a mean gap of at least 10 per block) kept only three at the default setting, all on the same 2-pixel line. The other six lost details, dots and holes of 2 to 4 pixels, triggered no suggestion. Practical conclusion: on a logo with small elements, the score and the zone list tell you when it is bad, not when it is complete. You need to look at the Damage view, zoomed in." },
      { type: "p", text: "Limit of the measurement: this is a synthetic, sharp, black-and-white image. On a real image the gaps are less stark, but the principle, a small detail that weighs nothing in an average, stays the same." },
      { type: "h2", text: "What kinds of missing details are there?" },
      { type: "ul", items: [
        "Filled counters: the holes inside letters and shapes, lost just like small dots;",
        "Merged elements: two close shapes fused into one;",
        "Vanished strokes: thin lines removed as noise;",
        "Flattened gradients: smooth transitions replaced by one flat colour.",
      ] },
      { type: "p", text: "Each has a slightly different cause. For small elements it is mostly the Speckle filter: in our test, at the default value, dots and holes of 4 pixels and under disappear, 6-pixel ones are kept, and a 2-pixel line is lost as soon as the filter is 2. The thresholds are detailed in [why small details disappear when you convert PNG to SVG](/vectofix/blog/why-small-details-disappear-when-you-convert-png-to-svg) and in [how to fix tiny shapes and artifacts](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg)." },
      { type: "h2", text: "How do you restore a detail locally?" },
      { type: "p", text: "Re-trace the damaged zone at a finer scale. In VectoFix you paint over it: the zone is enlarged, traced finely, then merged back, and the status bar reports the gap before and after. In our internal measurements, re-tracing recovered about 70 percent of the gap in the zone, while cleaning the pixels recovered between minus 1 and plus 12 percent, on three test images; this is a small sample, so take it as an indication. For a full demonstration on three sources, see [automatic vectorization vs manual tracing](/vectofix/blog/automatic-vectorization-vs-manual-tracing), and for the method, [how to repair a vector trace without re-tracing the entire image](/vectofix/blog/how-to-repair-a-vector-trace-without-re-tracing-the-entire-image)." },
      { type: "p", text: "If the zone was already faithful, the tool says so (“This area was already faithful: nothing to gain here”) and changes nothing useful. Each stroke can be undone, one at a time." },
      { type: "h2", text: "What if the detail is still missing after the brush stroke?" },
      { type: "ul", items: [
        "Paint tightly around the detail. According to the code, the re-trace enlargement goes up to ×3 for a zone of about 16,700 square pixels (roughly 130 × 130 pixels) and drops as the zone grows, down to ×1 around 150,000 square pixels: a large zone is re-traced less finely than a small one;",
        "use several small strokes rather than one large one;",
        "check that the original image really contains the detail: if it was already lost in the source, no tracer can restore it. See [how to vectorize a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details);",
        "consider a larger or better-quality source image, which often fixes the problem at the root.",
      ] },
      { type: "h2", text: "What does restoring detail cost in file size?" },
      { type: "p", text: "Restoring detail adds nodes. On a 900 px logo, seven brush strokes took one test trace from roughly 49,000 to 87,600 anchor points. On the damaged logo (low-quality JPEG) of the earlier article, a single stroke took the trace from 323 to 2,065 nodes. Conversely, on a clean logo one stroke multiplied the nodes (from 56 to 657) for a 0.02 improvement in the gap: repairing was pointless. Check the node count next to the fidelity score and undo strokes that add weight without visible benefit." },
      { type: "h2", text: "Conclusion: find it, then fix only that" },
      { type: "p", text: "A missing detail is a local problem and deserves a local fix. Look for it at high zoom or in the Damage view, without settling for the score, re-trace the zone, then check the weight. You can test VectoFix with 3 full-resolution exports; Pro is a one-time €39. To go further, [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization) gives the overview." },
    ],
    faq: [
      { q: "Why is a letter filled in after vectorization?", a: "The tracer treated the small inner space as noise or merged it with the surrounding shape. In our test, a hole of 4 pixels or less disappears at the default Speckle filter." },
      { q: "How do I find missing details in an SVG?", a: "Compare the original and the SVG at the same zoom, or open the view that shows the gap in red. Do not rely on the fidelity score alone: a small detail weighs very little in it." },
      { q: "Will restoring details make the file heavier?", a: "Yes, a more detailed zone has more nodes. In our measurements, from a few hundred to several thousand extra nodes depending on the case: watch the count." },
      { q: "What if the original never had the detail?", a: "Then no tracer can restore it; use a better source or redraw that detail." },
      { q: "Can I undo a repair?", a: "In VectoFix, yes, stroke by stroke." },
    ],
  }),

  make({
    slug: "corriger-les-details-manquants-dans-un-svg",
    title: "Comment corriger les détails manquants dans un SVG",
    metaTitle: "Détails manquants dans un SVG : les repérer et les corriger — VectoFix",
    description: "Lettres bouchées, points et traits disparus : comment repérer ce qui manque dans un SVG (le score ne suffit pas, mesure à l'appui), le restituer sans alourdir tout le fichier.",
    date: "2026-12-11",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Pour corriger les détails manquants dans un SVG, repérez d'abord précisément ce qui manque en le comparant à l'original à fort zoom, puis retracez uniquement ces zones à une échelle plus fine. Ne vous fiez pas à la note de fidélité seule : dans notre test, un tracé qui avait perdu 7 détails sur 18 affichait encore 99,5 sur 100. Restituer un détail avec un réglage global coûte en général plus qu'il ne rapporte, car cela alourdit tout le fichier." },
      { type: "p", text: "Un SVG peut perdre des détails de plusieurs façons : une lettre dont l'espace intérieur s'est bouché, un trait fin disparu, un point effacé, deux formes proches soudées en une, un reflet devenu plat. Avant de corriger, il faut les voir. Cet article donne une méthode pour les trouver et les restituer, dans la logique de [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique)." },
      { type: "h2", text: "Comment trouver ce qui manque ?" },
      { type: "p", text: "Ne vous fiez pas à votre seul œil : le cerveau complète les formes familières, et un point de 3 pixels disparaît sans que l'on s'en aperçoive. Trois gestes aident :" },
      { type: "ul", items: [
        "placez l'original et le SVG à la même taille et alternez entre les deux à fort zoom. Dans VectoFix, maintenir la touche Espace affiche l'original ;",
        "regardez d'abord les lettrages, les petites icônes, les points et les zones de texture fine : c'est là que le détail se perd en premier ;",
        "ouvrez la vue « Dégâts » : elle affiche l'original atténué et surligne en rouge les endroits où le SVG s'écarte de lui (l'écart par pixel est amplifié trois fois pour le rendre visible).",
      ] },
      { type: "p", text: "Un repère utile : si presque toute l'image rougit, le problème n'est probablement pas un détail local manquant mais une image qui convient mal à la vectorisation, comme un rendu peint ou une photo. Un détail manquant, lui, se voit comme une petite tache rouge isolée." },
      { type: "h2", text: "Pourquoi la note de fidélité ne suffit-elle pas ?" },
      { type: "p", text: "C'est le piège que nous avons mesuré. La note de fidélité est une moyenne sur toute l'image : un détail minuscule pèse presque rien dedans. Nous avons repris l'image de test d'[un article précédent](/vectofix/blog/pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg) : 760 × 260 pixels, noir sur blanc, avec 18 petits éléments (6 traits, 6 points, 6 trous dans des disques, de 2 à 10 pixels), tracée avec le préréglage Aplats et le Filtre parasites à ses valeurs successives. Résultats :" },
      { type: "ul", items: [
        "Filtre à 0 : aucun détail perdu, écart moyen 0,00 ;",
        "Filtre à 4 (la valeur par défaut) : 7 détails perdus sur 18, mais seulement 0,09 % des pixels dépassent le seuil de dégradation, et l'écart moyen est de 1,19 sur 255, soit une fidélité d'environ 99,5 sur 100 ;",
        "Filtre à 8 : 11 détails perdus, 0,19 % des pixels marqués ;",
        "Filtre à 12 : 13 détails perdus, 0,29 % des pixels marqués.",
      ] },
      { type: "p", text: "Chaque détail perdu a un écart de 240 à 255 sur 255 : il est parfaitement visible dans la vue Dégâts, en rouge vif. Mais il ne représente qu'une poignée de pixels, donc la note reste excellente. De même, la liste des zones que propose VectoFix (une grille de 16 × 16 blocs, six zones au plus, avec un écart moyen d'au moins 10 par bloc) n'en a retenu que trois au réglage par défaut, toutes sur le même trait de 2 pixels. Les six autres détails perdus, des points et des trous de 2 à 4 pixels, n'ont déclenché aucune proposition. Conclusion pratique : sur un logo avec de petits éléments, la note et la liste de zones disent quand c'est grave, pas quand c'est complet. Il faut regarder la vue Dégâts, agrandie." },
      { type: "p", text: "Limite de la mesure : c'est une image synthétique, nette, en noir et blanc. Sur une vraie image, les écarts sont moins francs, mais le principe, un petit détail qui ne pèse rien dans une moyenne, reste le même." },
      { type: "h2", text: "Quels types de détails manquants existe-t-il ?" },
      { type: "ul", items: [
        "Les contreformes bouchées : les trous à l'intérieur des lettres et des formes, perdus au même titre que les petits points ;",
        "Les éléments fusionnés : deux formes proches soudées en une ;",
        "Les traits disparus : des lignes fines supprimées comme du bruit ;",
        "Les dégradés aplatis : des transitions douces remplacées par une couleur plate.",
      ] },
      { type: "p", text: "Chacun a une cause un peu différente. Pour les petits éléments, c'est surtout le Filtre parasites : dans notre test, avec la valeur par défaut, les points et trous de 4 pixels et moins disparaissent, ceux de 6 pixels sont gardés, et un trait de 2 pixels est perdu dès que le filtre vaut 2. Le détail des seuils est dans [pourquoi les petits détails disparaissent quand on convertit un PNG en SVG](/vectofix/blog/pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg) et dans [corriger les petites formes et artefacts](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg)." },
      { type: "h2", text: "Comment restituer un détail localement ?" },
      { type: "p", text: "Retracez la zone abîmée à une échelle plus fine. Dans VectoFix, vous la peignez : la zone est agrandie, vectorisée finement, puis réintégrée, et la barre d'état indique l'écart avant et après. Dans nos mesures internes, retracer a récupéré environ 70 % de l'écart dans la zone, alors que nettoyer les pixels en récupérait entre moins 1 et plus 12 %, sur trois images de test ; ce sont des mesures sur un petit échantillon, à prendre comme une indication. Pour une démonstration complète sur trois sources, voir [vectorisation automatique ou traçage manuel](/vectofix/blog/vectorisation-automatique-ou-tracage-manuel), et pour la méthode, [réparer un tracé sans retracer toute l'image](/vectofix/blog/reparer-un-trace-vectoriel-sans-retracer-toute-l-image)." },
      { type: "p", text: "Si la zone était déjà fidèle, l'outil l'indique (« Cette zone était déjà fidèle : rien à gagner ici ») et ne change rien d'utile. Chaque coup peut être annulé, un par un." },
      { type: "h2", text: "Et si le détail manque encore après le coup de pinceau ?" },
      { type: "ul", items: [
        "Peignez la zone de façon serrée autour du détail. D'après le code, l'agrandissement du retracé va jusqu'à ×3 pour une zone d'environ 16 700 pixels carrés (à peu près 130 × 130 pixels) et diminue quand la zone grandit, pour tomber à ×1 vers 150 000 pixels carrés : une grande zone est retracée moins finement qu'une petite ;",
        "utilisez plusieurs petits coups plutôt qu'un seul grand ;",
        "vérifiez que l'image d'origine contient vraiment le détail : s'il était déjà perdu dans la source, aucun vectoriseur ne peut le restituer. Voir [vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details) ;",
        "envisagez une image source plus grande ou de meilleure qualité, ce qui règle souvent le problème à la racine.",
      ] },
      { type: "h2", text: "Que coûte la restitution en poids de fichier ?" },
      { type: "p", text: "Restituer du détail ajoute des nœuds. Sur un logo de 900 pixels, sept coups de pinceau ont fait passer un tracé de test d'environ 49 000 à 87 600 points d'ancrage. Sur le logo abîmé (JPEG basse qualité) de l'article précédent, un seul coup a fait passer le tracé de 323 à 2 065 nœuds. À l'inverse, sur un logo propre, un coup a multiplié les nœuds (de 56 à 657) pour un gain de 0,02 d'écart : réparer n'avait aucun intérêt. Regardez le nombre de nœuds à côté de la note de fidélité, et annulez les coups qui alourdissent sans bénéfice visible." },
      { type: "h2", text: "Conclusion : le trouver, puis ne corriger que cela" },
      { type: "p", text: "Un détail manquant est un problème local qui mérite une correction locale. Cherchez-le à fort zoom ou dans la vue Dégâts, sans vous contenter de la note, retracez la zone, puis vérifiez le poids. Vous pouvez tester VectoFix avec 3 exports en pleine résolution ; Pro est un achat unique de 39 €. Pour aller plus loin, [corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique) donne la vue d'ensemble." },
    ],
    faq: [
      { q: "Pourquoi une lettre est-elle bouchée après vectorisation ?", a: "Le vectoriseur a traité le petit espace intérieur comme du bruit ou l'a fusionné avec la forme environnante. Dans notre test, un trou de 4 pixels ou moins disparaît avec le Filtre parasites par défaut." },
      { q: "Comment trouver les détails manquants dans un SVG ?", a: "Comparez l'original et le SVG au même zoom, ou ouvrez la vue qui montre l'écart en rouge. Ne vous fiez pas à la seule note de fidélité : un petit détail y pèse très peu." },
      { q: "Restituer les détails alourdit-il le fichier ?", a: "Oui, une zone plus détaillée a plus de nœuds. Dans nos mesures, de quelques centaines à plusieurs milliers de nœuds en plus selon le cas : surveillez le nombre." },
      { q: "Et si l'original n'avait jamais le détail ?", a: "Alors aucun vectoriseur ne peut le restituer ; utilisez une meilleure source ou redessinez ce détail." },
      { q: "Peut-on annuler une réparation ?", a: "Dans VectoFix, oui, coup par coup." },
    ],
  }),
  make({
    slug: "corriger-les-traces-svg-casses-ou-incorrects",
    title: "Comment corriger des tracés SVG cassés ou incorrects",
    metaTitle: "Tracés SVG cassés : trouver le défaut et le corriger — VectoFix",
    description: "Tracés ouverts, trous bouchés, formes empilées, éclats : reconnaître le défaut d'un SVG, le corriger dans un éditeur ou retracer la zone, avec nos mesures.",
    date: "2026-12-14",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Pour corriger des tracés SVG cassés ou incorrects, identifiez d'abord le problème : tracé ouvert, trou rempli, formes empilées, éclats parasites ou forme simplement fausse. Les défauts de structure se corrigent dans un éditeur vectoriel ; une forme mal reconnue se retrace localement. Dans nos tests, les SVG sortis du moteur de VectoFix ne contenaient aucun tracé ouvert : leurs défauts étaient ailleurs." },
      { type: "p", text: "« Mon tracé est cassé » recouvre des situations très différentes. Un fichier dessiné ou assemblé à la main n'a pas les mêmes défauts qu'un fichier produit par vectorisation automatique, et le bon remède dépend de cette origine. Cet article les passe en revue, avec des mesures pour ce que nous avons pu tester. Si le fichier part vers une machine, lisez aussi [comment contrôler et préparer un SVG pour la découpe laser](/vectofix/blog/comment-preparer-un-svg-pour-la-decoupe-laser-lightburn)." },
      { type: "h2", text: "En quoi consiste réellement un tracé ?" },
      { type: "p", text: "Un tracé SVG est une liste de commandes : aller à un point, tracer une droite ou une courbe jusqu'au suivant, éventuellement fermer la forme avec la commande Z. Le format est décrit dans la [spécification SVG du W3C sur les tracés](https://www.w3.org/TR/SVG2/paths.html). Un même élément peut contenir plusieurs sous-tracés, par exemple le contour extérieur d'une lettre et son trou." },
      { type: "p", text: "Un tracé est ouvert quand il n'est pas fermé explicitement. Le piège est que cela ne se voit pas toujours. Nous avons dessiné un triangle à deux côtés seulement, puis nous l'avons affiché de deux façons : avec un remplissage, le côté manquant n'apparaît pas, la forme est peinte comme si elle était fermée ; avec un simple contour, le trou est là. Un fichier peut donc sembler parfait à l'écran et poser problème à une machine qui suit les contours." },
      { type: "h2", text: "Quels sont les problèmes les plus courants ?" },
      { type: "ul", items: [
        "Les tracés ouverts : des contours qui ne se rejoignent pas. Fréquents dans les dessins faits à la main ou les imports de logiciels de plan",
        "Les trous remplis : le centre d'un O ou d'un A est plein alors qu'il devrait être vide, souvent à cause de la règle de remplissage",
        "Les formes empilées : deux formes superposées là où une seule est attendue, ou un fond qui passe sous tout le reste",
        "Les éclats parasites : des dizaines de petites formes autour des bords, typiques d'une source compressée",
        "Les formes fausses : lettre fusionnée avec sa voisine, angle arrondi, détail disparu",
      ] },
      { type: "h2", text: "Que produit une vectorisation automatique ?" },
      { type: "p", text: "Nous avons tracé trois images avec le préréglage Aplats de VectoFix et inspecté le code obtenu : le logo de démonstration net à 600 pixels, le même logo enregistré en JPEG de qualité 15, et un anneau noir sur fond blanc." },
      { type: "ul", items: [
        "Logo net : 4 tracés, 5 sous-tracés, aucun non fermé",
        "Logo JPEG : 168 tracés, 169 sous-tracés, aucun non fermé, mais 123 tracés couvrent moins de 100 pixels chacun",
        "Anneau : 3 formes pleines empilées, dans l'ordre un rectangle blanc, un disque noir, puis un disque blanc posé par-dessus",
      ] },
      { type: "p", text: "Deux leçons. D'abord, chercher des tracés ouverts dans un fichier issu de ce moteur est une perte de temps : sur ces trois images il n'y en avait aucun, et aucun contour, seulement des formes remplies. Ensuite, le centre de l'anneau n'est pas un trou : c'est une forme blanche posée sur le noir. À l'écran, rien ne le distingue d'un vrai trou. Pour une découpe, un vinyle ou une broderie, la différence est totale : la matière sous la forme blanche existe toujours. Ces résultats valent pour notre moteur et ces images, pas pour tous les vectoriseurs." },
      { type: "h2", text: "Comment corriger les défauts de structure dans un éditeur ?" },
      { type: "p", text: "Un éditeur vectoriel comme [Inkscape](https://inkscape.org) permet de travailler nœud par nœud et forme par forme. Les gestes utiles :" },
      { type: "ul", items: [
        "Fermer un tracé : avec l'outil d'édition des nœuds, sélectionnez les deux nœuds d'extrémité et joignez-les",
        "Ouvrir un vrai trou : sélectionnez la forme du dessous et la forme blanche du dessus, puis utilisez la commande Différence du menu Chemin",
        "Fusionner des formes qui se chevauchent : sélectionnez les formes de même couleur, puis appliquez Union",
        "Changer la règle de remplissage : dans le panneau Fond et contour, basculez entre les deux modes et observez les zones intérieures",
        "Nettoyer les éclats : sélectionnez les petits objets, vérifiez à l'écran qu'aucun n'est un vrai détail, puis supprimez",
      ] },
      { type: "p", text: "Sur la règle de remplissage, un point précis mérite d'être connu. Avec deux carrés imbriqués dessinés dans le même sens, notre rendu test remplit le centre avec la règle « non nulle » (nonzero) et le laisse vide avec la règle « pair-impair » (evenodd). Dessinés en sens opposés, le centre est vide dans les deux cas. Si un trou se bouche en passant d'un logiciel à l'autre, c'est la première chose à regarder. Dupliquez le fichier avant toute opération : une Différence mal ciblée détruit la forme du dessous." },
      { type: "h2", text: "Quand vaut-il mieux retracer que corriger ?" },
      { type: "p", text: "Quand la forme elle-même est fausse. Déplacer des nœuds un à un pour reconstruire une lettre mal reconnue est le mauvais niveau de travail : le défaut vient de la vectorisation, et c'est là qu'il faut agir. Retracez la zone à une échelle plus fine, sans toucher au reste du fichier. C'est la logique de [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique)." },
      { type: "p", text: "Pour être clair, VectoFix n'édite pas les tracés nœud par nœud : il ne ferme pas un contour ouvert et ne transforme pas une forme posée par-dessus en trou. Ces corrections restent le travail d'un éditeur. Il sert à retracer les zones abîmées, puis à les réintégrer. Ce retraçage ajoute des nœuds : gardez un œil sur le compteur, et voyez [pourquoi trop de nœuds posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe)." },
      { type: "p", text: "Pour les éclats d'une source compressée, ni l'éditeur ni le pinceau ne sont le premier réflexe : repartez d'une meilleure image si vous l'avez, sinon augmentez le Filtre parasites et la Fusion des teintes. La méthode est détaillée dans [corriger les petites formes et artefacts](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg)." },
      { type: "h2", text: "Comment vérifier le résultat ?" },
      { type: "ul", items: [
        "Passez en mode d'affichage des contours dans votre éditeur : les formes empilées et les éclats apparaissent immédiatement",
        "Placez un fond de couleur vive sous le dessin : les vrais trous laissent voir la couleur, les faux trous restent blancs",
        "Zoomez fortement sur les jonctions et les coins",
        "Comptez les objets : un logo de quelques formes qui en affiche des centaines cache des éclats",
        "Pour une découpe, lancez l'aperçu de votre logiciel de machine avant de consommer de la matière",
      ] },
      { type: "p", text: "Pour une liste de contrôle complète avant production, voyez [la checklist avant envoi à la découpe laser](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser)." },
      { type: "h2", text: "Conclusion : nommer le défaut avant de choisir l'outil" },
      { type: "p", text: "Un tracé cassé n'est pas un problème unique. Contours ouverts, trous bouchés et formes empilées relèvent d'un éditeur ; une forme mal reconnue relève d'un retraçage local ; une pluie d'éclats relève souvent de la source. Commencez par le fond coloré et la vue en contours : en une minute, vous saurez dans quel cas vous êtes. Vous pouvez essayer VectoFix avec 3 exports en pleine résolution ; Pro est un achat unique de 39 €." },
      { type: "p", text: "À lire aussi : [comment contrôler un SVG avant production](/vectofix/blog/comment-controler-un-svg-avant-production), où nous testons quatre contrôles face à dix défauts." },
    ],
    faq: [
      { q: "Qu'est-ce qu'un tracé ouvert en SVG ?", a: "Un tracé qui n'est pas fermé explicitement. Rempli, il peut paraître fermé à l'écran ; en contour, le trou apparaît." },
      { q: "Comment fermer un tracé ouvert ?", a: "Dans un éditeur vectoriel, sélectionnez les deux nœuds d'extrémité avec l'outil d'édition des nœuds et joignez-les." },
      { q: "Pourquoi le centre de ma lettre n'est-il pas un vrai trou ?", a: "Parce que certains vectoriseurs posent une forme de la couleur du fond par-dessus la lettre. C'est ce que nous avons constaté avec le moteur de VectoFix sur un anneau." },
      { q: "VectoFix corrige-t-il les nœuds ?", a: "Non. Il retrace les zones abîmées ; les corrections au niveau des nœuds relèvent d'un éditeur vectoriel." },
      { q: "Comment repérer les formes superposées ?", a: "Affichez les contours dans votre éditeur et placez un fond de couleur vive sous le dessin." },
    ],
  }),
  make({
    slug: "how-to-fix-broken-or-incorrect-svg-paths",
    title: "How to Fix Broken or Incorrect SVG Paths",
    metaTitle: "Broken SVG Paths: Find the Fault and Fix It — VectoFix",
    description: "Open paths, filled holes, stacked shapes, fragments: identify what is wrong with an SVG, fix it in an editor or re-trace the zone, with our measurements.",
    date: "2026-12-14",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "To fix broken or incorrect SVG paths, identify the problem first: an open path, a filled hole, stacked shapes, stray fragments, or a shape that is simply wrong. Structural faults belong in a vector editor; a badly recognised shape is better re-traced locally. In our tests, SVG files produced by the VectoFix engine had no open paths at all: their faults were elsewhere." },
      { type: "p", text: "“My path is broken” covers very different situations. A file drawn or assembled by hand does not have the same faults as one produced by automatic vectorization, and the right remedy depends on that origin. This article goes through them, with measurements for what we could test. If the file is heading to a machine, also read [how to check and prepare an SVG for laser cutting](/vectofix/blog/how-to-check-and-prepare-svg-for-laser-cutting-lightburn)." },
      { type: "h2", text: "What does a path actually consist of?" },
      { type: "p", text: "An SVG path is a list of commands: move to a point, draw a line or a curve to the next one, optionally close the shape with the Z command. The format is described in the [W3C SVG specification on paths](https://www.w3.org/TR/SVG2/paths.html). One element can hold several subpaths, for example the outer outline of a letter and its hole." },
      { type: "p", text: "A path is open when it is not closed explicitly. The catch is that this does not always show. We drew a triangle with only two sides and displayed it two ways: with a fill, the missing side is invisible and the shape is painted as if closed; with an outline only, the gap is there. A file can therefore look perfect on screen and still be a problem for a machine that follows outlines." },
      { type: "h2", text: "What are the most common problems?" },
      { type: "ul", items: [
        "Open paths: outlines that do not meet. Common in hand-drawn files or imports from drafting software",
        "Filled holes: the middle of an O or an A is solid when it should be empty, often because of the fill rule",
        "Stacked shapes: two shapes on top of each other where one is expected, or a background running under everything",
        "Stray fragments: dozens of tiny shapes around edges, typical of a compressed source",
        "Wrong shapes: a letter merged with its neighbour, a rounded corner, a missing detail",
      ] },
      { type: "h2", text: "What does automatic vectorization actually produce?" },
      { type: "p", text: "We traced three images with the VectoFix Flat preset and inspected the code: the sharp demo logo at 600 pixels, the same logo saved as a quality-15 JPEG, and a black ring on a white background." },
      { type: "ul", items: [
        "Sharp logo: 4 paths, 5 subpaths, none left open",
        "JPEG logo: 168 paths, 169 subpaths, none left open, but 123 paths cover fewer than 100 pixels each",
        "Ring: 3 solid shapes stacked, in order a white rectangle, a black disc, then a white disc placed on top",
      ] },
      { type: "p", text: "Two lessons. First, hunting for open paths in a file from this engine wastes your time: there were none in these three images, and no outlines, only filled shapes. Second, the centre of the ring is not a hole: it is a white shape sitting on the black one. On screen nothing tells it apart from a real hole. For cutting, vinyl or embroidery the difference is total: the material under the white shape still exists. These results hold for our engine and these images, not for every vectorizer." },
      { type: "h2", text: "How do you fix structural faults in an editor?" },
      { type: "p", text: "A vector editor such as [Inkscape](https://inkscape.org) lets you work node by node and shape by shape. The useful moves:" },
      { type: "ul", items: [
        "Close a path: with the node tool, select the two end nodes and join them",
        "Open a real hole: select the lower shape and the white shape on top, then use Difference in the Path menu",
        "Merge overlapping shapes: select shapes of the same colour, then apply Union",
        "Change the fill rule: in the Fill and Stroke panel, switch between the two modes and watch the inner areas",
        "Clean up fragments: select the small objects, check on screen that none is a real detail, then delete",
      ] },
      { type: "p", text: "One point about fill rules is worth knowing. With two nested squares drawn in the same direction, our test render fills the centre under the nonzero rule and leaves it empty under the evenodd rule. Drawn in opposite directions, the centre is empty in both cases. If a hole fills up when a file moves from one program to another, look there first. Duplicate the file before any operation: a Difference applied to the wrong pair destroys the lower shape." },
      { type: "h2", text: "When is re-tracing better than editing?" },
      { type: "p", text: "When the shape itself is wrong. Moving nodes one by one to rebuild a badly recognised letter is the wrong level of work: the fault comes from the trace, so act there. Re-trace the zone at a finer scale without touching the rest of the file. That is the logic of [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization)." },
      { type: "p", text: "To be clear, VectoFix does not edit paths node by node: it does not close an open outline, and it does not turn a shape placed on top into a hole. Those fixes remain a job for an editor. It re-traces damaged zones and puts them back. Re-tracing adds nodes, so keep an eye on the count, and see [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines)." },
      { type: "p", text: "For the fragments of a compressed source, neither the editor nor the brush comes first: start again from a better image if you have one, otherwise raise the speckle filter and the colour merging. The method is detailed in [how to fix tiny shapes and artifacts](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg)." },
      { type: "h2", text: "How do you check the result?" },
      { type: "ul", items: [
        "Switch your editor to outline view: stacked shapes and fragments show up at once",
        "Put a bright background under the drawing: real holes show the colour, fake holes stay white",
        "Zoom in hard on joins and corners",
        "Count the objects: a logo made of a few shapes that reports hundreds is hiding fragments",
        "For cutting, run your machine software's preview before using material",
      ] },
      { type: "p", text: "For a full pre-production list, see [how to fix an SVG before sending it to a laser cutter](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter)." },
      { type: "h2", text: "Conclusion: name the fault before picking the tool" },
      { type: "p", text: "A broken path is not a single problem. Open outlines, filled holes and stacked shapes belong in an editor; a badly recognised shape calls for a local re-trace; a shower of fragments often comes from the source. Start with the coloured background and the outline view: within a minute you will know which case you are in. You can try VectoFix with 3 full-resolution exports; Pro is a one-time €39." },
      { type: "p", text: "Related reading: [how to check an SVG before production](/vectofix/blog/how-to-check-an-svg-before-production), where we test four checks against ten planted defects." },
    ],
    faq: [
      { q: "What is an open path in SVG?", a: "A path that is not explicitly closed. Filled, it can look closed on screen; drawn as an outline, the gap shows." },
      { q: "How do I close an open path?", a: "In a vector editor, select the two end nodes with the node tool and join them." },
      { q: "Why is the centre of my letter not a real hole?", a: "Because some vectorizers place a shape in the background colour on top of the letter. That is what we saw with the VectoFix engine on a ring." },
      { q: "Does VectoFix fix nodes?", a: "No. It re-traces damaged zones; node-level fixes belong in a vector editor." },
      { q: "How can I spot overlapping shapes?", a: "Show outlines in your editor and put a bright background under the drawing." },
    ],
  }),
  make({
    slug: "why-does-my-svg-have-too-many-nodes",
    title: "Why Does My SVG Have Too Many Nodes?",
    metaTitle: "SVG with too many nodes: causes and fixes — VectoFix",
    description: "Too many nodes in a traced SVG: we measure what the source image, preset, colours and speckle filter change, and how to diagnose your file.",
    image: { src: "/images/blog/vectofix-too-many-nodes-en.jpg", alt: "Bar chart of node counts for one logo: clean PNG 56, JPEG quality 40 643, JPEG quality 15 1,199; on the quality 15 JPEG the Colours setting gives 1,199 at 6, 204 at 4 and 93 at 2 with colours lost" },
    date: "2026-12-16",
    author: "The VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "An SVG has too many nodes because the tracer follows the pixel outline: every irregularity, speck and extra shade turns into anchor points. The source is usually the first cause, then the colour and speckle settings. On one logo, in our measurement, the trace went from 56 nodes from a clean PNG to 1,199 from a heavily compressed JPEG: about twenty-one times more, for the same drawing." },
      { type: "p", text: "You open the file and your editor reports thousands of nodes for a logo that looks simple. This article explains where they come from, how to find the cause in your file and which setting to change first, with measurements made on the VectoFix engine. If your question is what those nodes do to the material, read [why too many SVG nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines)." },
      { type: "h2", text: "What is a node, and how many is normal?" },
      { type: "p", text: "A node, or anchor point, is a point an outline passes through and where it can change direction. A hand-drawn circle needs four. A traced shape follows its pixel boundary: the rougher the boundary, the more segments it takes to follow it." },
      { type: "p", text: "There is no universal normal number. A four-shape logo and a detailed illustration have nothing in common. The useful test is comparison: does the same drawing, traced from a better source or with other settings, look the same with far fewer points? If so, the extra nodes were adding nothing." },
      { type: "p", text: "Counters also differ between programs. The figures here are the ones VectoFix counts (the drawing commands in the file). Always compare files measured with the same tool." },
      { type: "h2", text: "Is the source the problem?" },
      { type: "p", text: "Check this first, because no setting fully makes up for a poor image. We rendered our demo logo at 600 px, then saved it as JPEG at two quality levels, using the Flat preset with default settings:" },
      { type: "ul", items: [
        "Clean PNG: 4 shapes, 56 nodes, 2.3 KB;",
        "JPEG quality 40: 104 shapes, 643 nodes, 22.9 KB;",
        "JPEG quality 15: 168 shapes, 1,199 nodes, 41 KB.",
      ] },
      { type: "p", text: "The drawing did not change: compression alone added dust along the edges and inside the flat areas. The tracer cannot know those pixels are an accident, so it traces them. The resolution of a clean file matters far less: 42 nodes at 200 px, 56 at 600 px, 68 at 1,200 px. A larger image is not a problem in itself; a dirty one is." },
      { type: "p", text: "Before touching any setting, look for the original file: an export from the design program, a PDF, a PNG that was never recompressed. A screenshot or an image sent through a messaging app has often been compressed on the way. If all you have is a small image, see [how to vectorize a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)." },
      { type: "h2", text: "Which settings push the node count up?" },
      { type: "p", text: "On the most damaged JPEG we changed one setting at a time. The gap quoted below is the average difference per pixel, out of 255, between the rendered SVG and the clean original logo: lower means more faithful." },
      { type: "h3", text: "The preset" },
      { type: "p", text: "The Flat preset gives 1,199 nodes (gap 4.16). The Detailed preset, designed for photos and gradients, gives 6,158, about five times more, with a worse gap (4.59): it carefully reproduced the noise. On the clean PNG both presets stay light (56 and 62 nodes)." },
      { type: "h3", text: "The number of colours" },
      { type: "p", text: "The Colours slider runs from 1 to 8 and works in powers of two. At 6 (64 shades, the default): 1,199 nodes. At 4 (16 shades): 204 nodes, and the gap even improves (3.87). At 3: 120 nodes, but the gap rises to 5.74. At 2: 93 nodes and a gap of 11.99, because colours of the logo are gone. There is a useful plateau, then a cliff." },
      { type: "h3", text: "Colour merging and the speckle filter" },
      { type: "p", text: "Colour merging at 0 gives 2,590 nodes; at 24 (default) 1,199; at 40, 414. The speckle filter at 0 gives 3,747 nodes and 2,045 shapes; at 4 (default), 1,199; at 10, 507; at 20, 287. Be careful: the filter cannot tell a speck of dust from the dot on an i. Past a certain value it removes real details too, as we explain in [how to fix tiny shapes and artifacts](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg)." },
      { type: "h3", text: "Curves or polygons?" },
      { type: "p", text: "Switching to polygons did not reduce the node count in this test (1,269 against 1,199). The file, however, dropped from 41 to 18 KB. File size and node count are two different things: one can fall without the other." },
      { type: "h2", text: "How do you diagnose your own file?" },
      { type: "p", text: "Five minutes in a vector editor usually point to the cause:" },
      { type: "ul", items: [
        "many tiny shapes, isolated or along the edges: specks, raise the filter;",
        "several layers of nearly identical colours: lower Colours or raise colour merging;",
        "a few large shapes with a huge number of points: rough edges, go back to the source (see [how to fix jagged edges](/vectofix/blog/how-to-fix-jagged-edges-after-image-vectorization));",
        "nodes everywhere on a photo or a gradient: the subject is complex, this is not a defect.",
      ] },
      { type: "p", text: "Then compare with the starting image at high zoom. If the roughness is already visible in the pixels, the SVG is only copying it. The full checking method is in [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization)." },
      { type: "h2", text: "When is a high node count acceptable?" },
      { type: "p", text: "For screen display, or for artwork with real detail, a high count can be the honest price of fidelity. For a cutter, a laser or embroidery, aim for the lowest count that respects the shape." },
      { type: "p", text: "Repairs count too. Re-tracing a damaged zone locally makes it more accurate and heavier. In another measurement, a single Faithful brush stroke on the clean logo took the trace from 56 to 657 nodes for a gap that improved by only 0.02: that repair was not worth it. On a 200 px JPEG logo, by contrast, the gap on the zone went from 12.09 to 6.71, at the cost of going from 323 to 2,065 nodes overall. The question is always: can I see what I gain? For the choice between automatic and manual work, see [automatic vectorization vs manual tracing](/vectofix/blog/automatic-vectorization-vs-manual-tracing)." },
      { type: "p", text: "One last point: VectoFix already simplifies the trace after vectorizing, by removing anchor points that are almost aligned. In the measurements above, this step brought the most damaged JPEG from 2,496 down to 1,199 nodes, for instance. In principle it is not free, since it approximates the outline, and it does not fix the cause: a dirty source stays heavy." },
      { type: "h2", text: "Conclusion: the count is a symptom, not a verdict" },
      { type: "p", text: "In order: a better source, then the right preset, then Colours, colour merging and speckle filter, one setting at a time, checking the result at high zoom. The values here come from a single logo and a compression we applied ourselves: they show tendencies, not thresholds to copy. [VectoFix](/vectofix/en) shows fidelity and node count on the same line, with 3 full-resolution SVG exports to try; the Pro licence is a one-time €39." },
      { type: "p", text: "Related reading: [how to reduce SVG nodes without losing important details](/vectofix/blog/how-to-reduce-svg-nodes-without-losing-important-details), with measurements on simplification." },
    ],
    faq: [
      { q: "How many nodes should a logo have?", a: "There is no fixed number. Compare with the same drawing traced from a clean source: in our test the clean PNG gave 56 nodes and the heavily compressed JPEG 1,199." },
      { q: "Why does my traced logo have so many nodes?", a: "Usually because the source is compressed or noisy, or because the preset and colour count make the tracer follow useless shades." },
      { q: "Do more nodes mean better quality?", a: "Not necessarily. In our test the Detailed preset gave about five times more nodes than Flat on a JPEG, with a worse gap to the original." },
      { q: "Does a smaller file always have fewer nodes?", a: "No. Switching to polygons cut the file size by more than half in our test without reducing the node count." },
      { q: "Can I reduce nodes without changing the shape?", a: "Within limits. Any simplification approximates the outline: always check the result at high zoom." },
    ],
  }),
  make({
    slug: "pourquoi-mon-svg-a-trop-de-noeuds",
    title: "Pourquoi mon SVG a-t-il trop de nœuds ?",
    metaTitle: "SVG avec trop de nœuds : causes et réglages — VectoFix",
    description: "Trop de nœuds dans un SVG vectorisé : nos mesures sur l'effet de l'image source, du préréglage, des couleurs et du filtre parasites, et comment diagnostiquer.",
    image: { src: "/images/blog/vectofix-trop-de-noeuds-fr.jpg", alt: "Graphique du nombre de nœuds pour un même logo : PNG net 56, JPEG qualité 40 643, JPEG qualité 15 1 199 ; sur ce dernier, Couleurs à 6 donne 1 199, à 4 donne 204, à 2 donne 93 avec des couleurs perdues" },
    date: "2026-12-16",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Un SVG a trop de nœuds parce que le vectoriseur suit le contour des pixels : chaque irrégularité, chaque tache et chaque nuance en trop devient des points d'ancrage. La première cause est le plus souvent la source, puis les réglages de couleurs et de parasites. Sur un même logo, dans notre mesure, le tracé est passé de 56 nœuds à partir d'un PNG net à 1 199 à partir d'un JPEG très compressé : environ vingt et une fois plus, pour le même dessin." },
      { type: "p", text: "Vous ouvrez le fichier et l'éditeur annonce des milliers de nœuds pour un logo qui paraît simple. Cet article explique d'où ils viennent, comment trouver la cause dans votre fichier et quel réglage toucher en premier, avec des mesures faites sur le moteur de VectoFix. Si votre question est plutôt ce que ces nœuds provoquent sur la matière, lisez [pourquoi trop de nœuds dans un SVG posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe)." },
      { type: "h2", text: "Qu'est-ce qu'un nœud, et combien est-ce normal ?" },
      { type: "p", text: "Un nœud, ou point d'ancrage, est un endroit par lequel un contour passe et où il peut changer de direction. Un cercle dessiné à la main en demande quatre. Une forme vectorisée, elle, suit sa frontière de pixels : plus cette frontière est rugueuse, plus il faut de segments pour la suivre." },
      { type: "p", text: "Il n'existe pas de nombre « normal » valable pour tous les fichiers. Un logo de quatre formes et une illustration détaillée n'ont rien à voir. Le bon repère est la comparaison : le même dessin, tracé à partir d'une meilleure source ou avec d'autres réglages, donne-t-il un résultat visuellement équivalent avec beaucoup moins de points ? Si oui, les nœuds en trop n'apportaient rien." },
      { type: "p", text: "Les compteurs diffèrent aussi d'un logiciel à l'autre. Les chiffres de cet article sont ceux que compte VectoFix (les commandes de tracé du fichier). Comparez toujours des fichiers mesurés avec le même outil." },
      { type: "h2", text: "La source est-elle en cause ?" },
      { type: "p", text: "C'est la première chose à vérifier, parce qu'aucun réglage ne compense entièrement une mauvaise image. Nous avons rendu le logo de démonstration en 600 px, puis nous l'avons enregistré en JPEG à deux niveaux de qualité, avec le préréglage Aplats et les réglages par défaut :" },
      { type: "ul", items: [
        "PNG net : 4 formes, 56 nœuds, 2,3 Ko ;",
        "JPEG qualité 40 : 104 formes, 643 nœuds, 22,9 Ko ;",
        "JPEG qualité 15 : 168 formes, 1 199 nœuds, 41 Ko.",
      ] },
      { type: "p", text: "Le dessin n'a pas changé : seule la compression a ajouté de la poussière le long des bords et dans les aplats. Le vectoriseur ne sait pas que ces pixels sont un accident, il les trace. La résolution d'un fichier propre joue beaucoup moins : 42 nœuds en 200 px, 56 en 600 px, 68 en 1 200 px. Une image plus grande n'est donc pas un problème en soi ; une image sale, si." },
      { type: "p", text: "Avant tout réglage, cherchez le fichier d'origine : un export du logiciel de dessin, un PDF, un PNG non recompressé. Une capture d'écran ou une image passée par une messagerie a souvent été compressée en route. Si vous n'avez qu'une petite image, voyez [comment vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)." },
      { type: "h2", text: "Quels réglages font monter le nombre de nœuds ?" },
      { type: "p", text: "Sur le JPEG le plus abîmé, nous avons changé un seul réglage à la fois. L'écart indiqué est la différence moyenne par pixel entre le SVG rendu et le logo net d'origine, sur 255 : plus il est bas, plus le résultat est fidèle." },
      { type: "h3", text: "Le préréglage" },
      { type: "p", text: "Le préréglage Aplats donne 1 199 nœuds (écart 4,16). Le préréglage Détaillé, pensé pour les photos et les dégradés, en donne 6 158, soit environ cinq fois plus, pour un écart moins bon (4,59) : il a soigneusement reproduit le bruit. Sur le PNG net, les deux préréglages restent sobres (56 et 62 nœuds)." },
      { type: "h3", text: "Le nombre de couleurs" },
      { type: "p", text: "Le curseur Couleurs va de 1 à 8 et fonctionne en puissances de deux. À 6 (64 teintes, la valeur par défaut) : 1 199 nœuds. À 4 (16 teintes) : 204 nœuds, avec un écart qui s'améliore même (3,87). À 3 : 120 nœuds, mais l'écart monte à 5,74. À 2 : 93 nœuds et un écart de 11,99, parce que des couleurs du logo ont disparu. Il y a donc un palier utile, puis une falaise." },
      { type: "h3", text: "La fusion des teintes et le filtre parasites" },
      { type: "p", text: "La fusion des teintes à 0 donne 2 590 nœuds ; à 24 (défaut) 1 199 ; à 40, 414. Le filtre parasites à 0 donne 3 747 nœuds et 2 045 formes ; à 4 (défaut), 1 199 ; à 10, 507 ; à 20, 287. Attention : le filtre ne distingue pas une poussière d'un point sur un i. Au-delà d'une certaine valeur, il supprime aussi de vrais détails, comme nous l'expliquons dans [corriger les petites formes et les artefacts](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg)." },
      { type: "h3", text: "Courbes ou polygones ?" },
      { type: "p", text: "Passer en polygones ne réduit pas le nombre de nœuds dans ce test (1 269 contre 1 199). Le fichier, lui, descend de 41 à 18 Ko. Retenez que le poids en kilo-octets et le nombre de nœuds sont deux choses différentes : l'un peut baisser sans l'autre." },
      { type: "h2", text: "Comment diagnostiquer votre propre fichier ?" },
      { type: "p", text: "Cinq minutes dans un éditeur vectoriel suffisent en général à désigner la cause :" },
      { type: "ul", items: [
        "beaucoup de formes minuscules, isolées ou le long des bords : des parasites, montez le filtre ;",
        "plusieurs calques de couleurs presque identiques : baissez Couleurs ou montez la fusion des teintes ;",
        "quelques grandes formes avec énormément de points : des bords rugueux, revenez à la source (voir [corriger les bords crénelés](/vectofix/blog/corriger-les-bords-creneles-apres-vectorisation)) ;",
        "des nœuds partout sur une photo ou un dégradé : c'est le sujet qui est complexe, pas un défaut.",
      ] },
      { type: "p", text: "Comparez ensuite avec l'image de départ, à fort zoom. Si la rugosité est déjà visible dans les pixels, le SVG ne fait que la recopier. La méthode complète de contrôle est décrite dans [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique)." },
      { type: "h2", text: "Quand un nombre élevé est-il acceptable ?" },
      { type: "p", text: "Pour un affichage à l'écran, ou pour un dessin avec un vrai détail, un nombre élevé peut être le prix honnête de la fidélité. Pour une découpeuse, un laser ou une broderie, visez le nombre le plus bas qui respecte la forme." },
      { type: "p", text: "Il faut aussi compter les réparations. Retracer localement une zone abîmée la rend plus juste et plus lourde. Dans une autre mesure, un seul coup de pinceau Fidèle sur le logo net a fait passer le tracé de 56 à 657 nœuds pour un écart amélioré de 0,02 seulement : là, la réparation n'en valait pas la peine. Sur un logo JPEG de 200 px, au contraire, l'écart sur la zone est passé de 12,09 à 6,71, au prix de 323 à 2 065 nœuds pour l'ensemble. La question à se poser est toujours : ce que je gagne se voit-il ? Sur ce choix entre automatique et manuel, voyez [vectorisation automatique ou traçage manuel](/vectofix/blog/vectorisation-automatique-ou-tracage-manuel)." },
      { type: "p", text: "Dernier point : VectoFix simplifie déjà le tracé après la vectorisation, en retirant des points d'ancrage presque alignés. Dans les mesures ci-dessus, cette étape a par exemple ramené le JPEG le plus abîmé de 2 496 à 1 199 nœuds. Elle n'est pas gratuite en théorie, puisqu'elle approxime le contour, et elle ne corrige pas la cause : une source sale reste lourde." },
      { type: "h2", text: "Conclusion : le nombre est un symptôme, pas un verdict" },
      { type: "p", text: "Dans l'ordre : une meilleure source, puis le préréglage adapté, puis Couleurs, fusion des teintes et filtre parasites, un réglage à la fois, en regardant le résultat à fort zoom. Les valeurs de cet article viennent d'un seul logo et d'une compression que nous avons nous-mêmes appliquée : elles montrent des tendances, pas des seuils à recopier. [VectoFix](/vectofix) affiche la fidélité et le nombre de nœuds sur la même ligne, avec 3 exports SVG en pleine résolution à essayer ; la licence Pro est un achat unique de 39 €." },
      { type: "p", text: "À lire aussi : [comment réduire les nœuds d'un SVG sans perdre les détails importants](/vectofix/blog/reduire-les-noeuds-d-un-svg-sans-perdre-les-details-importants), avec des mesures sur la simplification." },
    ],
    faq: [
      { q: "Combien de nœuds doit avoir un logo ?", a: "Il n'y a pas de nombre fixe. Comparez avec le même dessin tracé à partir d'une source propre : dans notre test, le PNG net donnait 56 nœuds et le JPEG très compressé 1 199." },
      { q: "Pourquoi mon logo vectorisé a-t-il autant de nœuds ?", a: "Le plus souvent parce que la source est compressée ou bruitée, ou parce que le préréglage et le nombre de couleurs font tracer des nuances inutiles." },
      { q: "Plus de nœuds veut-il dire meilleure qualité ?", a: "Pas forcément. Dans notre test, le préréglage Détaillé donnait environ cinq fois plus de nœuds que Aplats sur un JPEG, avec un écart à l'original moins bon." },
      { q: "Un fichier plus léger a-t-il forcément moins de nœuds ?", a: "Non. Passer en polygones a divisé le poids par plus de deux dans notre test sans réduire le nombre de nœuds." },
      { q: "Peut-on réduire les nœuds sans changer la forme ?", a: "Dans certaines limites. Toute simplification approxime le contour : vérifiez toujours le résultat à fort zoom." },
    ],
  }),
  make({
    slug: "how-to-reduce-svg-nodes-without-losing-important-details",
    title: "How to Reduce SVG Nodes Without Losing Important Details",
    metaTitle: "Reduce SVG nodes without losing details — VectoFix",
    description: "Source, tracing settings, simplification: what each step removes in nodes and what it costs in fidelity, with measurements on the VectoFix engine.",
    image: { src: "/images/blog/vectofix-reduce-nodes-en.jpg", alt: "Chart for one logo: simplification tolerance 1.5 px gives 1,199 nodes with a gap of 4.16, 12 px gives 504 nodes with a gap of 4.57; reaching about 500 nodes with a speckle filter of 10 gives a gap of 4.11" },
    date: "2026-12-18",
    author: "The VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "To reduce nodes without losing important details, work in this order: a cleaner source, then the tracing settings (colours, colour merging, speckle filter), then simplification of the finished trace, checking the gap to the original after each step. In our measurements the first two steps remove the most nodes for the least fidelity; simplification gives a first gain that is almost free, then its cost rises. And VectoFix already applies a light simplification after every trace." },
      { type: "p", text: "If you first want to understand where the nodes come from, read [why does my SVG have too many nodes?](/vectofix/blog/why-does-my-svg-have-too-many-nodes). Here we start from an existing trace and look at how to lighten it without damaging the shape, with figures measured on the VectoFix engine." },
      { type: "h2", text: "What does VectoFix already do to reduce nodes?" },
      { type: "p", text: "After every trace, VectoFix removes the anchor points that are almost aligned with their neighbours (a Ramer-Douglas-Peucker pass, with a tolerance of 1.5 px in the trace's own coordinates). The tolerance is not adjustable in the application. The gap quoted in this article is the average difference per pixel, out of 255, between the rendered SVG and the clean original logo: lower means more faithful." },
      { type: "p", text: "On our demo logo saved as a heavily compressed JPEG (quality 15, Flat preset), the raw trace has 2,496 nodes. After this step 1,199 remain, and the gap goes from 4.18 to 4.16: no measurable loss. On the clean PNG the trace goes from 273 to 56 nodes with the gap unchanged at 0.63. This step already removes the bulk of redundant nodes at no visible cost. It is the starting point for everything below, not an option to add." },
      { type: "h2", text: "Step 1: start from a cleaner source" },
      { type: "p", text: "No later step matches the source. In the same measurements the clean PNG gives 56 nodes and the quality 15 JPEG 1,199, for the same drawing. If you can find the original file, an export that was never recompressed, you save more than any simplification will. The full figures are in the article on [why an SVG has too many nodes](/vectofix/blog/why-does-my-svg-have-too-many-nodes); for a small image, see [how to vectorize a low-resolution logo](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)." },
      { type: "h2", text: "Step 2: set the trace before simplifying" },
      { type: "p", text: "On the same quality 15 JPEG we compared two ways of getting down to about 500 nodes:" },
      { type: "ul", items: [
        "Speckle filter at 10 instead of 4, then the usual simplification: 507 nodes and a gap of 4.11, with 36 shapes instead of 168;",
        "Default settings, then a much stronger simplification (12 px instead of 1.5): 504 nodes and a gap of 4.57.",
      ] },
      { type: "p", text: "At equal node count, the upstream setting is more faithful than forced simplification. Setting Colours to 4 gives 204 nodes for a gap of 3.87, better than the default (4.16). Be careful with both: the speckle filter cannot tell dust from the dot on an i, and below 4 colours real colours of the logo disappear (at 2 the gap reaches 11.99 in our test). See [how to fix tiny shapes and artifacts](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg) before raising the filter too far." },
      { type: "h2", text: "Step 3: should you simplify further?" },
      { type: "p", text: "VectoFix has no simplification slider: going further happens in an editor or cutting software. To see what that could give, we re-ran the same simplification as the application with stronger tolerances (same logo, quality 15 JPEG, default settings):" },
      { type: "ul", items: [
        "1.5 px (VectoFix): 1,199 nodes, gap 4.16;",
        "3 px: 739 nodes, gap 4.08;",
        "5 px: 613 nodes, gap 4.21;",
        "8 px: 558 nodes, gap 4.41;",
        "12 px: 504 nodes, gap 4.57.",
      ] },
      { type: "p", text: "Doubling the tolerance once removes another 38 percent of the nodes with no measurable cost. After that the gain flattens (613 down to 504 between 5 and 12 px) while the gap climbs. On the clean PNG, a 12 px tolerance doubles the gap (0.63 to 1.38) to save twelve nodes (56 to 44): on a clean source there is almost nothing left to gain." },
      { type: "p", text: "The tolerance is in pixels of the traced image. For a 600 px wide logo that will be cut at 20 cm, one pixel is about 0.33 mm, so 1.5 px is about 0.5 mm and 3 px about 1 mm. Work out what your machine tolerates: [why too many nodes are a problem for cutting machines](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines) explains what it does with a heavy file." },
      { type: "h2", text: "How do you simplify in an editor or cutting software?" },
      { type: "p", text: "These tools use their own algorithms, so our figures do not transfer: look at the result each time. In Inkscape, the [Simplify command (Ctrl+L)](https://inkscape.org/en/doc/tutorials/advanced/tutorial-advanced.html) reduces the number of nodes while almost preserving the shape. According to the official tutorial, the amount of simplification depends on the size of the selection (adding a larger object makes it more aggressive), and pressing Ctrl+L several times in quick succession raises the threshold on each press. One press, a look, and undo if needed." },
      { type: "p", text: "LightBurn offers [Optimize Selected Shapes](https://docs.lightburnsoftware.com/1.7/Reference/OptimizeSelectedShapes/) (Edit menu, Alt+Shift+O). It adjusts shapes within a maximum error tolerance that you set with sliders, previews the result in the workspace and shows the number of points before and after. It has three options: smoothing, fitting to lines and fitting to arcs. Its documentation says it is often useful for cleaning up traced artwork, and warns that stronger smoothing can lose small details or round off sharp corners." },
      { type: "h2", text: "What does a local repair cost in nodes?" },
      { type: "p", text: "Repairing with the brush restores detail but adds nodes. Two figures already published: on the clean logo, one Faithful stroke took the trace from 56 to 657 nodes for a gap that improved by only 0.02; on a 200 px JPEG logo, the zone went from a gap of 12.09 to 6.71, at the price of 323 to 2,065 nodes overall. On one stroke of that comparison, the Light mode gave 1,438 nodes for a gap of 5.97, against 2,065 nodes for 5.91 in Faithful. The details are in [automatic vectorization vs manual tracing](/vectofix/blog/automatic-vectorization-vs-manual-tracing). Repair what is visibly wrong, and undo a stroke that adds weight without a visible gain." },
      { type: "h2", text: "How do you check that the important details are still there?" },
      { type: "p", text: "The average gap is computed over the whole image: a small detail, a dot or a thin line, can vanish without moving it. After each step, zoom to 400 percent on the details that matter and compare with the original, look at the Damage map view in VectoFix, and read the node count again. If a detail has gone missing, [how to fix missing details in an SVG](/vectofix/blog/how-to-fix-missing-details-in-an-svg) shows what to do. Stop when the shape is right and the weight suits the final use: screen, cutting or embroidery." },
      { type: "h2", text: "Conclusion: save upstream, simplify with measure" },
      { type: "p", text: "The best savings come from the source and the settings; the application's own simplification then removes the redundant points; an extra pass in your editor is worth it once, rarely more. The values here come from a single logo and a compression we applied ourselves: they show tendencies, not thresholds to copy. [VectoFix](/vectofix/en) shows fidelity and node count on the same line, with 3 full-resolution SVG exports to try; the Pro licence is a one-time €39." },
    ],
    faq: [
      { q: "How do I reduce nodes in an SVG?", a: "Start from a cleaner source, then adjust the tracing settings (colours, colour merging, speckle filter), then simplify the finished trace in your editor or cutting software, checking the result after each step." },
      { q: "Does VectoFix reduce nodes automatically?", a: "Yes, lightly: after every trace it removes almost-aligned anchor points, with a fixed tolerance of 1.5 px that you cannot change. In our test it took a trace from 2,496 to 1,199 nodes with no measurable loss of fidelity." },
      { q: "Does simplification damage the shape?", a: "The more you force it, the more the gap grows. In our test, going from 1.5 to 3 px cost nothing measurable; at 12 px the gap rose from 4.16 to 4.57." },
      { q: "Does a speckle filter help?", a: "Yes on noisy sources: at 10 instead of 4 it brought a trace from 1,199 to 507 nodes. But it can also remove real small details, so check the result." },
      { q: "Can Inkscape or LightBurn reduce nodes?", a: "Yes. Inkscape has the Simplify command (Ctrl+L) and LightBurn has Optimize Selected Shapes (Alt+Shift+O). Always check the result at high zoom." },
    ],
  }),
  make({
    slug: "reduire-les-noeuds-d-un-svg-sans-perdre-les-details-importants",
    title: "Comment réduire les nœuds d'un SVG sans perdre les détails importants",
    metaTitle: "Réduire les nœuds d'un SVG sans perdre de détails — VectoFix",
    description: "Source, réglages du tracé, simplification : ce que chaque étape retire en nœuds et ce qu'elle coûte en fidélité, avec nos mesures sur le moteur VectoFix.",
    image: { src: "/images/blog/vectofix-reduire-noeuds-fr.jpg", alt: "Graphique pour un logo : une tolérance de simplification de 1,5 px donne 1 199 nœuds pour un écart de 4,16, 12 px donne 504 nœuds pour un écart de 4,57 ; arriver à environ 500 nœuds avec un filtre parasites à 10 donne un écart de 4,11" },
    date: "2026-12-18",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Pour réduire les nœuds sans perdre les détails importants, agissez dans cet ordre : une source plus propre, puis les réglages du tracé (couleurs, fusion des teintes, filtre parasites), puis la simplification du tracé terminé, en vérifiant l'écart à l'original après chaque étape. Dans nos mesures, les deux premières étapes retirent le plus de nœuds pour le moins de fidélité ; la simplification offre un premier gain presque gratuit, puis son coût monte. Et VectoFix applique déjà une simplification légère après chaque tracé." },
      { type: "p", text: "Si vous voulez d'abord comprendre d'où viennent les nœuds, lisez [pourquoi mon SVG a-t-il trop de nœuds ?](/vectofix/blog/pourquoi-mon-svg-a-trop-de-noeuds). Ici, on part d'un tracé existant et on cherche à l'alléger sans abîmer la forme, avec des chiffres mesurés sur le moteur de VectoFix." },
      { type: "h2", text: "Que fait déjà VectoFix pour réduire les nœuds ?" },
      { type: "p", text: "Après chaque tracé, VectoFix retire les points d'ancrage presque alignés avec leurs voisins (passe de Ramer-Douglas-Peucker, tolérance de 1,5 px dans les coordonnées du tracé). Cette tolérance n'est pas réglable dans l'application. L'écart cité dans cet article est la différence moyenne par pixel, sur 255, entre le SVG rendu et le logo d'origine net : plus il est bas, plus c'est fidèle." },
      { type: "p", text: "Sur notre logo de démo enregistré en JPEG très compressé (qualité 15, préréglage Aplats), le tracé brut compte 2 496 nœuds. Après cette étape, il en reste 1 199 et l'écart passe de 4,18 à 4,16 : aucune perte mesurable. Sur le PNG net, le tracé passe de 273 à 56 nœuds avec un écart inchangé à 0,63. Cette étape retire déjà l'essentiel des nœuds redondants sans coût visible : c'est le point de départ de tout ce qui suit, pas une option à ajouter." },
      { type: "h2", text: "Étape 1 : partir d'une source plus propre" },
      { type: "p", text: "Aucune étape ultérieure n'égale la source. Dans les mêmes mesures, le PNG net donne 56 nœuds et le JPEG qualité 15 en donne 1 199, pour le même dessin. Si vous retrouvez le fichier d'origine, un export jamais recompressé, vous économisez plus que n'importe quelle simplification. Les chiffres complets sont dans l'article [pourquoi mon SVG a trop de nœuds](/vectofix/blog/pourquoi-mon-svg-a-trop-de-noeuds) ; pour une petite image, voir [vectoriser un logo basse résolution](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)." },
      { type: "h2", text: "Étape 2 : régler le tracé avant de simplifier" },
      { type: "p", text: "Sur le même JPEG qualité 15, nous avons comparé deux façons d'arriver à environ 500 nœuds :" },
      { type: "ul", items: [
        "Filtre parasites à 10 au lieu de 4, puis la simplification habituelle : 507 nœuds et un écart de 4,11, avec 36 formes au lieu de 168 ;",
        "Réglages par défaut, puis une simplification bien plus forte (12 px au lieu de 1,5) : 504 nœuds et un écart de 4,57.",
      ] },
      { type: "p", text: "À nombre de nœuds égal, le réglage en amont est plus fidèle que la simplification forcée. Mettre Couleurs à 4 donne 204 nœuds pour un écart de 3,87, meilleur que celui du défaut (4,16). Attention aux deux : le filtre parasites ne distingue pas une poussière du point d'un i, et sous 4 couleurs des teintes réelles du logo disparaissent (à 2, l'écart atteint 11,99 dans notre test). Voir [corriger les petites formes et artefacts](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg) avant de monter le filtre trop haut." },
      { type: "h2", text: "Étape 3 : faut-il simplifier davantage ?" },
      { type: "p", text: "VectoFix n'a pas de curseur de simplification : aller plus loin se fait dans un éditeur ou un logiciel de découpe. Pour voir ce que cela pourrait donner, nous avons refait tourner la même simplification que l'application avec des tolérances plus fortes (même logo, JPEG qualité 15, réglages par défaut) :" },
      { type: "ul", items: [
        "1,5 px (VectoFix) : 1 199 nœuds, écart 4,16 ;",
        "3 px : 739 nœuds, écart 4,08 ;",
        "5 px : 613 nœuds, écart 4,21 ;",
        "8 px : 558 nœuds, écart 4,41 ;",
        "12 px : 504 nœuds, écart 4,57.",
      ] },
      { type: "p", text: "Doubler une fois la tolérance retire encore 38 % des nœuds sans coût mesurable. Ensuite le gain s'aplatit (de 613 à 504 entre 5 et 12 px) pendant que l'écart grimpe. Sur le PNG net, une tolérance de 12 px double l'écart (0,63 à 1,38) pour économiser douze nœuds (56 à 44) : sur une source propre, il n'y a presque plus rien à gagner." },
      { type: "p", text: "La tolérance est en pixels de l'image tracée. Pour un logo de 600 px de large découpé à 20 cm, un pixel vaut environ 0,33 mm : 1,5 px font environ 0,5 mm et 3 px environ 1 mm. Calculez ce que tolère votre machine : [pourquoi trop de nœuds posent problème aux machines de découpe](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe) explique ce qu'elle fait d'un fichier lourd." },
      { type: "h2", text: "Comment simplifier dans un éditeur ou un logiciel de découpe ?" },
      { type: "p", text: "Ces outils ont leurs propres algorithmes : nos chiffres ne se transposent pas, regardez le résultat à chaque fois. Dans Inkscape, la [commande Simplifier (Ctrl+L)](https://inkscape.org/en/doc/tutorials/advanced/tutorial-advanced.html) réduit le nombre de nœuds en conservant presque la forme. D'après le tutoriel officiel, le degré de simplification dépend de la taille de la sélection (ajouter un objet plus grand la rend plus agressive), et des appuis rapprochés sur Ctrl+L augmentent le seuil à chaque fois. Un appui, un coup d'œil, et on annule si besoin." },
      { type: "p", text: "LightBurn propose [Optimize Selected Shapes](https://docs.lightburnsoftware.com/1.7/Reference/OptimizeSelectedShapes/) (menu Edit, Alt+Maj+O). Elle ajuste les formes dans une tolérance d'erreur maximale réglée avec des curseurs, montre le résultat dans l'espace de travail et affiche le nombre de points avant et après. Trois options : lissage, ajustement à des lignes, ajustement à des arcs. Sa documentation la dit souvent utile pour nettoyer des tracés issus d'une vectorisation, et prévient qu'un lissage plus fort peut faire perdre de petits détails ou arrondir des angles vifs." },
      { type: "h2", text: "Que coûte une réparation locale en nœuds ?" },
      { type: "p", text: "Réparer au pinceau restitue du détail mais ajoute des nœuds. Deux chiffres déjà publiés : sur le logo net, un coup de pinceau Fidèle a fait passer le tracé de 56 à 657 nœuds pour un écart amélioré de 0,02 seulement ; sur un logo JPEG de 200 px, l'écart de la zone est passé de 12,09 à 6,71, au prix de 323 à 2 065 nœuds au total. Sur un coup de cette comparaison, le mode Léger donnait 1 438 nœuds pour un écart de 5,97, contre 2 065 nœuds pour 5,91 en Fidèle. Le détail est dans [vectorisation automatique ou traçage manuel](/vectofix/blog/vectorisation-automatique-ou-tracage-manuel). Réparez ce qui est visiblement faux, et annulez un coup qui alourdit sans gain visible." },
      { type: "h2", text: "Comment vérifier que les détails importants sont toujours là ?" },
      { type: "p", text: "L'écart moyen est calculé sur toute l'image : un petit détail, un point ou un trait fin, peut disparaître sans le faire bouger. Après chaque étape, zoomez à 400 % sur les détails qui comptent et comparez à l'original, regardez la vue Carte des dégradations de VectoFix et relisez le nombre de nœuds. Si un détail a disparu, [corriger les détails manquants dans un SVG](/vectofix/blog/corriger-les-details-manquants-dans-un-svg) montre quoi faire. Arrêtez-vous quand la forme est juste et que le poids convient à l'usage final : écran, découpe ou broderie." },
      { type: "h2", text: "Conclusion : économiser en amont, simplifier avec mesure" },
      { type: "p", text: "Les meilleures économies viennent de la source et des réglages ; la simplification propre à l'application retire ensuite les points redondants ; une passe de plus dans votre éditeur vaut la peine une fois, rarement davantage. Les valeurs ci-dessus viennent d'un seul logo et d'une compression que nous avons appliquée nous-mêmes : elles montrent des tendances, pas des seuils à recopier. [VectoFix](/vectofix) affiche la fidélité et le nombre de nœuds sur la même ligne, avec 3 exports SVG en pleine résolution pour essayer ; la licence Pro est un achat unique de 39 €." },
    ],
    faq: [
      { q: "Comment réduire les nœuds d'un SVG ?", a: "Partez d'une source plus propre, réglez le tracé (couleurs, fusion des teintes, filtre parasites), puis simplifiez le tracé terminé dans votre éditeur ou votre logiciel de découpe, en vérifiant le résultat après chaque étape." },
      { q: "VectoFix réduit-il les nœuds automatiquement ?", a: "Oui, légèrement : après chaque tracé, il retire les points d'ancrage presque alignés, avec une tolérance fixe de 1,5 px que l'on ne peut pas changer. Dans notre test, il a fait passer un tracé de 2 496 à 1 199 nœuds sans perte de fidélité mesurable." },
      { q: "La simplification abîme-t-elle la forme ?", a: "Plus on la force, plus l'écart grandit. Dans notre test, passer de 1,5 à 3 px n'a rien coûté de mesurable ; à 12 px, l'écart est monté de 4,16 à 4,57." },
      { q: "Un filtre de parasites aide-t-il ?", a: "Oui sur les sources bruitées : à 10 au lieu de 4, il a fait passer un tracé de 1 199 à 507 nœuds. Mais il peut aussi retirer de vrais petits détails : vérifiez le résultat." },
      { q: "Inkscape ou LightBurn peuvent-ils réduire les nœuds ?", a: "Oui. Inkscape a la commande Simplifier (Ctrl+L) et LightBurn a Optimize Selected Shapes (Alt+Maj+O). Vérifiez toujours le résultat à fort zoom." },
    ],
  }),
  make({
    slug: "why-logo-vectorization-often-produces-bad-results",
    title: "Why Logo Vectorization Often Produces Bad Results",
    metaTitle: "Why logo vectorization goes wrong — VectoFix",
    description: "Lost counters, ragged circles, a brand colour turned brown: why a logo traces badly, with measurements on the VectoFix engine.",
    image: { src: "/images/blog/vectofix-logo-bad-results-en.jpg", alt: "Four VectoFix renders of a fictional logo: 1,200 px source keeps 12 text counters of 12, 400 px keeps 8, 200 px JPEG keeps 1, and with Colours set to 2 the blue and orange become brown" },
    date: "2026-12-21",
    author: "The VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "Logos often vectorize badly for two reasons: the file is too small or too compressed to still contain the shapes, and the settings merge things that must stay separate. In our test on one logo, a 1,200 px source kept all the text shapes, while a 200 px compressed copy lost most of the small lettering; and setting Colours to 2 turned a blue and orange logo into a single brown." },
      { type: "p", text: "A tracer only sees pixels: it does not know that a ring is a circle, that two letters are separate or that your orange is a brand colour. The general mechanism is described in [why a PNG to SVG conversion does not look like the original](/vectofix/blog/why-png-to-svg-conversion-doesnt-look-like-the-original). Here we look at what is specific to logos, with figures measured on the VectoFix engine." },
      { type: "h2", text: "What makes a logo hard to trace?" },
      { type: "ul", items: [
        "Lettering, where counters (the holes in A, B, R, e), serifs and thin strokes decide whether it can be read;",
        "Exact geometry: true circles, straight lines, even spacing, which the eye checks at once;",
        "Small source files, often taken from a website header, an email signature or an avatar;",
        "Brand colours that must stay what they are, while a tracer reduces colours to a palette.",
      ] },
      { type: "h2", text: "What did we measure?" },
      { type: "p", text: "We drew a fictional logo: an orange ring, the initials AB, the words ATELIER BOREAL in a serif face and a smaller line in italics, in two colours (dark blue and orange). The reference is the clean 1,200 px image. We traced copies of it with the Flat preset, as PNG and as heavily compressed JPEG (quality 30). On the two lines of text, the reference has 30 separate ink shapes and 12 counters: a different number means letters merged, broke apart or vanished. The gap is the average difference per pixel, out of 255, between the rendered SVG and the reference." },
      { type: "ul", items: [
        "1,200 px PNG: 30 shapes, 12 counters, gap 2.12, 1,314 nodes;",
        "1,200 px JPEG: 30 shapes, 12 counters, gap 2.30, 4,857 nodes;",
        "400 px PNG: 24 shapes, 8 counters, gap 3.78, 856 nodes;",
        "400 px JPEG: 25 shapes, 6 counters, gap 5.35, 2,909 nodes;",
        "200 px PNG: 14 shapes, 4 counters, gap 7.23, 438 nodes;",
        "200 px JPEG: 12 shapes, 1 counter, gap 9.07, 1,472 nodes.",
      ] },
      { type: "p", text: "At 200 px in JPEG the small italic line is unreadable, the letters of the name run into each other and the ring edge becomes ragged: the irregularity of its radius goes from 0.39 px on the reference to 3.57 px. Note also that a low node count is not a sign of quality: the 200 px PNG has few nodes because shapes have disappeared." },
      { type: "h2", text: "Does upscaling a small logo fix it?" },
      { type: "p", text: "Partly, and less than hoped. We enlarged the files three times before tracing. On the 200 px JPEG the gap improved from 9.07 to 6.78, but the text came out in 45 pieces instead of 30, with 3 counters out of 12: smoother edges, letters still broken. On the 400 px PNG it recovered 11 counters instead of 8 but split the text into 58 shapes. Enlarging does not bring back information that is not in the file. A bigger original is worth far more; see [how to vectorize a low-resolution logo](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)." },
      { type: "h2", text: "Why did our logo turn brown?" },
      { type: "p", text: "The Colours slider limits the palette used for the whole image, white background included. On the 1,200 px JPEG we moved it from 2 to 6 (6 is the value of the Flat preset):" },
      { type: "ul", items: [
        "2: blue and orange are merged into one brown, gap 8.42;",
        "3: both colours are kept (the orange comes out within 4 units of the original on each channel), gap 2.26, 1,537 nodes;",
        "4: gap 2.06, 3,069 nodes;",
        "6: gap 2.30, 4,857 nodes.",
      ] },
      { type: "p", text: "On this file, 3 gives almost the same fidelity as 6 with about three times fewer nodes, and 2 ruins the logo. The right value depends on your colours and on gradients, so do not copy ours: lower the slider step by step and stop just before a colour changes. A tool that only reports a smaller file would not tell you the brand colour is gone." },
      { type: "h2", text: "Why do automatic tools not notice?" },
      { type: "p", text: "Many tools produce a file and stop: they do not compare it with your image. The first inspection must then be yours, at high zoom, switching between the original and the SVG. Check the smallest line of text first, then the counters, the round shapes, the corners and the colours. VectoFix also renders the SVG back, compares it with your image and shows a damage map of the zones that differ. The map points to places to look at; it does not judge whether a letter is still the right letter." },
      { type: "h2", text: "When is redrawing the better choice?" },
      { type: "p", text: "When the logo is small, important and geometric, redrawing the ring and lines with a pen tool gives a cleaner result, and resetting the text in the original typeface, if you know it and are licensed to use it, beats any trace of 200 px lettering. Tracers such as [Potrace](https://potrace.sourceforge.net) do their job well, but they were not designed to recover a designer's intentions. Our comparison of [automatic vectorization and manual tracing](/vectofix/blog/automatic-vectorization-vs-manual-tracing) gives a decision grid." },
      { type: "h2", text: "What is a sensible order of work?" },
      { type: "ul", items: [
        "Look for a better source: the designer's vector file, a PDF, a print file or a large export;",
        "Trace with the Flat preset, then lower Colours only while the brand colours stay right;",
        "Zoom on the smallest text and on round shapes;",
        "Repair the broken zones locally, and redraw only the shapes that must be exact.",
      ] },
      { type: "p", text: "For details that vanished, [why small details disappear when you convert PNG to SVG](/vectofix/blog/why-small-details-disappear-when-you-convert-png-to-svg) explains what can be recovered." },
      { type: "h2", text: "Conclusion: check the letters and the colours" },
      { type: "p", text: "A bad logo trace is rarely a surprise once you know where to look: small lettering, counters, circles and brand colours. These figures come from a single logo that we drew and compressed ourselves: they show tendencies, not thresholds. [VectoFix](/vectofix/en) offers 3 full-resolution SVG exports to try it on your own logo; the Pro licence is a one-time €39." },
      { type: "p", text: "Related reading: [how to fix a vectorized logo](/vectofix/blog/how-to-fix-a-vectorized-logo), with measurements on global settings and local repair." },
    ],
    faq: [
      { q: "Why does my logo look different after vectorization?", a: "The source may be too small or compressed to keep the lettering, or the settings reduced the colours too far. Compare the SVG with the original at high zoom." },
      { q: "What size should a logo be before vectorizing it?", a: "As large as you can find. In our test a 1,200 px source kept every text shape and a 200 px one did not. There is no universal threshold: it depends on how small the text is inside the logo." },
      { q: "Why did my brand colour change?", a: "The palette is too small: two close or distinct colours get averaged. Raise the Colours setting until the original colours come back." },
      { q: "Does upscaling help before tracing?", a: "It can smooth edges, but in our test it did not restore broken letters. A better original is the real fix." },
      { q: "Should a logo always be redrawn by hand?", a: "No. Trace, inspect, repair, and redraw only what must be exact." },
    ],
  }),
  make({
    slug: "pourquoi-la-vectorisation-de-logo-donne-souvent-de-mauvais-resultats",
    title: "Pourquoi la vectorisation de logo donne souvent de mauvais résultats",
    metaTitle: "Vectorisation de logo ratée : pourquoi — VectoFix",
    description: "Contreformes perdues, cercles déchiquetés, couleur de marque devenue marron : pourquoi un logo se vectorise mal, avec nos mesures sur VectoFix.",
    image: { src: "/images/blog/vectofix-logo-mauvais-resultats-fr.jpg", alt: "Quatre rendus VectoFix d'un logo fictif : la source de 1 200 px garde 12 contreformes sur 12, celle de 400 px en garde 8, le JPEG de 200 px une seule, et avec Couleurs sur 2 le bleu et l'orange deviennent marron" },
    date: "2026-12-21",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Un logo se vectorise souvent mal pour deux raisons : le fichier est trop petit ou trop compressé pour contenir encore les formes, et les réglages fusionnent ce qui devrait rester séparé. Dans notre test sur un logo, une source de 1 200 px a gardé toutes les formes du texte, alors qu'une copie compressée de 200 px a perdu la plupart du petit lettrage ; et avec le réglage Couleurs sur 2, un logo bleu et orange est devenu entièrement marron." },
      { type: "p", text: "Un vectoriseur ne voit que des pixels : il ignore qu'un anneau est un cercle, que deux lettres sont distinctes ou que votre orange est une couleur de marque. Le mécanisme général est décrit dans [pourquoi une conversion PNG en SVG ne ressemble pas à l'original](/vectofix/blog/pourquoi-conversion-png-svg-ne-ressemble-pas-a-l-original). Ici, on regarde ce qui est propre aux logos, avec des chiffres mesurés sur le moteur de VectoFix." },
      { type: "h2", text: "Qu'est-ce qui rend un logo difficile à vectoriser ?" },
      { type: "ul", items: [
        "Le lettrage, où les contreformes (les trous du A, du B, du R, du e), les empattements et les traits fins décident de la lisibilité ;",
        "La géométrie exacte : vrais cercles, lignes droites, espacements réguliers, que l'œil contrôle immédiatement ;",
        "Des fichiers sources petits, souvent repris d'un en-tête de site, d'une signature d'e-mail ou d'un avatar ;",
        "Des couleurs de marque qui doivent rester les mêmes, alors qu'un vectoriseur réduit les couleurs à une palette.",
      ] },
      { type: "h2", text: "Qu'avons-nous mesuré ?" },
      { type: "p", text: "Nous avons dessiné un logo fictif : un anneau orange, les initiales AB, les mots ATELIER BOREAL dans une police à empattements et une ligne plus petite en italique, en deux couleurs (bleu foncé et orange). La référence est l'image nette de 1 200 px. Nous en avons tracé des copies avec le préréglage Aplats, en PNG et en JPEG très compressé (qualité 30). Sur les deux lignes de texte, la référence compte 30 formes d'encre séparées et 12 contreformes : un nombre différent signifie que des lettres ont fusionné, se sont brisées ou ont disparu. L'écart est la différence moyenne par pixel, sur 255, entre le SVG rendu et la référence." },
      { type: "ul", items: [
        "PNG 1 200 px : 30 formes, 12 contreformes, écart 2,12, 1 314 nœuds ;",
        "JPEG 1 200 px : 30 formes, 12 contreformes, écart 2,30, 4 857 nœuds ;",
        "PNG 400 px : 24 formes, 8 contreformes, écart 3,78, 856 nœuds ;",
        "JPEG 400 px : 25 formes, 6 contreformes, écart 5,35, 2 909 nœuds ;",
        "PNG 200 px : 14 formes, 4 contreformes, écart 7,23, 438 nœuds ;",
        "JPEG 200 px : 12 formes, 1 contreforme, écart 9,07, 1 472 nœuds.",
      ] },
      { type: "p", text: "À 200 px en JPEG, la petite ligne en italique est illisible, les lettres du nom se rejoignent et le bord de l'anneau devient déchiqueté : l'irrégularité de son rayon passe de 0,39 px sur la référence à 3,57 px. Remarquez aussi qu'un faible nombre de nœuds n'est pas un signe de qualité : le PNG de 200 px en a peu parce que des formes ont disparu." },
      { type: "h2", text: "Agrandir un petit logo règle-t-il le problème ?" },
      { type: "p", text: "En partie, et moins qu'on l'espère. Nous avons agrandi les fichiers trois fois avant de les tracer. Sur le JPEG de 200 px, l'écart s'améliore de 9,07 à 6,78, mais le texte ressort en 45 morceaux au lieu de 30, avec 3 contreformes sur 12 : des bords plus lisses, des lettres toujours cassées. Sur le PNG de 400 px, on retrouve 11 contreformes au lieu de 8, mais le texte se découpe en 58 formes. Agrandir ne rend pas une information absente du fichier. Un original plus grand vaut bien davantage ; voir [vectoriser un logo basse résolution](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)." },
      { type: "h2", text: "Pourquoi notre logo est-il devenu marron ?" },
      { type: "p", text: "Le curseur Couleurs limite la palette utilisée pour toute l'image, fond blanc compris. Sur le JPEG de 1 200 px, nous l'avons fait varier de 2 à 6 (6 est la valeur du préréglage Aplats) :" },
      { type: "ul", items: [
        "2 : le bleu et l'orange sont fusionnés en un seul marron, écart 8,42 ;",
        "3 : les deux couleurs sont conservées (l'orange ressort à 4 unités près de l'original sur chaque canal), écart 2,26, 1 537 nœuds ;",
        "4 : écart 2,06, 3 069 nœuds ;",
        "6 : écart 2,30, 4 857 nœuds.",
      ] },
      { type: "p", text: "Sur ce fichier, 3 donne presque la même fidélité que 6 avec environ trois fois moins de nœuds, et 2 détruit le logo. La bonne valeur dépend de vos couleurs et de vos dégradés, ne recopiez donc pas la nôtre : baissez le curseur cran par cran et arrêtez-vous juste avant qu'une couleur change. Un outil qui annoncerait seulement un fichier plus léger ne vous dirait pas que la couleur de marque a disparu." },
      { type: "h2", text: "Pourquoi les outils automatiques ne le remarquent-ils pas ?" },
      { type: "p", text: "Beaucoup d'outils produisent un fichier et s'arrêtent : ils ne le comparent pas à votre image. La première inspection doit alors être la vôtre, à fort zoom, en alternant entre l'original et le SVG. Vérifiez d'abord la plus petite ligne de texte, puis les contreformes, les formes rondes, les angles et les couleurs. VectoFix, lui, réaffiche le SVG, le compare à votre image et montre une carte des dégradations des zones qui diffèrent. La carte indique où regarder ; elle ne juge pas si une lettre est encore la bonne lettre." },
      { type: "h2", text: "Quand vaut-il mieux redessiner ?" },
      { type: "p", text: "Quand le logo est petit, important et géométrique, redessiner l'anneau et les lignes à la plume donne un résultat plus propre, et recomposer le texte avec la police d'origine, si vous la connaissez et avez le droit de l'utiliser, vaut mieux que n'importe quel tracé d'un lettrage de 200 px. Des vectoriseurs comme [Potrace](https://potrace.sourceforge.net) font bien leur travail, mais ils n'ont pas été conçus pour retrouver les intentions d'un graphiste. Notre comparaison [vectorisation automatique ou traçage manuel](/vectofix/blog/vectorisation-automatique-ou-tracage-manuel) donne une grille de décision." },
      { type: "h2", text: "Dans quel ordre travailler ?" },
      { type: "ul", items: [
        "Chercher une meilleure source : le fichier vectoriel du graphiste, un PDF, un fichier d'impression ou un grand export ;",
        "Tracer avec le préréglage Aplats, puis baisser Couleurs seulement tant que les couleurs de marque restent justes ;",
        "Zoomer sur le plus petit texte et sur les formes rondes ;",
        "Réparer localement les zones cassées, et ne redessiner que les formes qui doivent être exactes.",
      ] },
      { type: "p", text: "Pour les détails disparus, [pourquoi les petits détails disparaissent quand on convertit un PNG en SVG](/vectofix/blog/pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg) explique ce qui peut être récupéré." },
      { type: "h2", text: "Conclusion : vérifiez les lettres et les couleurs" },
      { type: "p", text: "Une mauvaise vectorisation de logo est rarement une surprise quand on sait où regarder : petit lettrage, contreformes, cercles et couleurs de marque. Ces chiffres viennent d'un seul logo, que nous avons dessiné et compressé nous-mêmes : ils montrent des tendances, pas des seuils. [VectoFix](/vectofix) propose 3 exports SVG en pleine résolution pour essayer sur votre propre logo ; la licence Pro est un achat unique de 39 €." },
      { type: "p", text: "À lire aussi : [comment corriger un logo vectorisé](/vectofix/blog/corriger-un-logo-vectorise), avec des mesures sur les réglages globaux et la réparation locale." },
    ],
    faq: [
      { q: "Pourquoi mon logo est-il différent après vectorisation ?", a: "La source est peut-être trop petite ou trop compressée pour garder le lettrage, ou les réglages ont trop réduit les couleurs. Comparez le SVG à l'original à fort zoom." },
      { q: "Quelle taille doit faire un logo avant de le vectoriser ?", a: "La plus grande que vous trouviez. Dans notre test, une source de 1 200 px a gardé toutes les formes du texte, pas celle de 200 px. Il n'y a pas de seuil universel : cela dépend de la taille du texte dans le logo." },
      { q: "Pourquoi ma couleur de marque a-t-elle changé ?", a: "La palette est trop petite : des couleurs différentes sont moyennées. Remontez le réglage Couleurs jusqu'à retrouver les teintes d'origine." },
      { q: "Agrandir l'image avant de vectoriser aide-t-il ?", a: "Cela peut lisser les bords, mais dans notre test les lettres cassées ne sont pas revenues. Un meilleur original est la vraie solution." },
      { q: "Faut-il toujours redessiner un logo à la main ?", a: "Non. Vectorisez, inspectez, réparez, et ne redessinez que ce qui doit être exact." },
    ],
  }),
  make({
    slug: "how-to-fix-a-vectorized-logo",
    title: "How to Fix a Vectorized Logo: A Quick Recovery Method",
    metaTitle: "Fix a vectorized logo: measured recovery — VectoFix",
    description: "Merged letters, filled counters, unreadable small text: what global settings and a local repair really bring, with measurements on the VectoFix engine.",
    image: { src: "/images/blog/vectofix-fix-vectorized-logo-en.jpg", alt: "Two VectoFix renders of the text of a fictional logo from a 400 px JPEG: the global trace keeps 6 counters of 12, after repairing the text with the Brush 12 of 12 are back" },
    date: "2026-12-23",
    author: "The VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "To fix a badly vectorised logo, first try the cheap global settings, then repair only the damaged zones with a local re-trace, and redraw by hand just the shapes that must be exact. In our test the local repair brought back the counters (the holes) of the text, 6 of 12 to 12 of 12 on a 400 px source, but it also multiplied the nodes by four, so cleaning up is part of the method." },
      { type: "p", text: "You have a traced logo that is almost right: a letter has merged, an edge wobbles, the small italic line is unreadable. Starting again from scratch risks damaging what was already good. For the reasons logos trace badly, see [why logo vectorization often produces bad results](/vectofix/blog/why-logo-vectorization-often-produces-bad-results); here we measure what each kind of repair actually brings." },
      { type: "h2", text: "What did we test?" },
      { type: "p", text: "We reused the fictional logo of our previous measurements: an orange ring, the initials AB, ATELIER BOREAL in a serif face and a small italic line, in dark blue and orange. The clean 1,200 px image is the reference: on the two text lines it has 30 separate ink shapes and 12 counters. Our damaged sources are the same logo at 400 px and at 200 px, saved as JPEG at quality 30. All traces use the VectoFix engine; the gap is the average difference per pixel, out of 255, between the rendered SVG and the reference." },
      { type: "h2", text: "Does tracing again with other settings fix it?" },
      { type: "p", text: "Sometimes a little, and for free, so try it first. On the 400 px JPEG, the default Flat preset gives 25 shapes, 6 counters, a gap of 5.35 and 2,909 nodes. Then:" },
      { type: "ul", items: [
        "Detailed preset: 24 shapes, 8 counters, gap 5.22, but 8,580 nodes;",
        "Flat with Colours at 3: 9 counters, but the gap gets worse (6.33);",
        "Flat with Colours at 4: 27 shapes, 9 counters, gap 4.52, 1,400 nodes: the best global result here, and lighter;",
        "Flat with Colours at 8: 8 counters, gap 4.83.",
      ] },
      { type: "p", text: "On the 200 px JPEG the picture is the same but harsher: the default gives 12 shapes, 1 counter and a gap of 9.07; Colours at 4 only reaches a gap of 8.23 and still 1 counter, and at 3 the gap jumps to 13.38. The best value differs from one source to another, so test two or three and compare at high zoom. What no global setting did in our test was make the small italic line readable." },
      { type: "h2", text: "What does a local repair bring?" },
      { type: "p", text: "In VectoFix the Brush re-traces only the zone you paint, from the original pixels, at up to three times the scale, and leaves the rest of the SVG untouched. We painted the two text lines, with the Faithful mode:" },
      { type: "ul", items: [
        "400 px JPEG: counters 6 to 12 of 12; the gap inside the painted zone falls from 9.55 to 5.91 (minus 38 %); over the whole logo the gap goes from 5.35 to 5.11;",
        "200 px JPEG: counters 1 to 6 of 12; zone gap from 12.89 to 7.45 (minus 42 %); whole logo 9.07 to 8.33.",
        "Colours at 4 plus the Brush on the text: whole-logo gap 4.44 at 400 px and 7.56 at 200 px, the best figures of the test.",
      ] },
      { type: "p", text: "The whole-logo gap moves little because the text is a small part of the image; the zone gap and the render show the real change. On the 400 px source, the italic line goes from a smudge to readable words, and the serifs of ATELIER BOREAL come back. At 200 px the line is better but still imperfect: 6 counters out of 12 is not the original." },
      { type: "h2", text: "What does the repair cost?" },
      { type: "ul", items: [
        "Nodes: the 400 px trace goes from 2,909 to 12,272 nodes, about four times more; the Light mode gives 7,144 nodes and 11 counters, a reasonable compromise;",
        "Extra shapes: 44 ink shapes against 30 in the reference, mostly small specks and fringes around letters that the JPEG noise leaves behind;",
        "Limits: the ring was outside our painted zone and is just as ragged as before, and a 200 px source still does not give the original back.",
      ] },
      { type: "p", text: "The Brush uses information that is in your file; it cannot invent what compression destroyed. When the damage is geometric (a ring, a straight stem), local repair is not the right tool; see the next step. To go deeper on the gesture itself, read [how to repair a vector trace without re-tracing the entire image](/vectofix/blog/how-to-repair-a-vector-trace-without-re-tracing-the-entire-image)." },
      { type: "h2", text: "In what order should you work?" },
      { type: "ul", items: [
        "List the defects at high zoom: merged letters, filled counters, wobbly curves, lost thin strokes, specks, colour drift;",
        "Look for a better source; if none exists, you know the ceiling of what is recoverable;",
        "Test two or three global settings, mainly Colours, and keep the best one;",
        "Paint only the damaged zones with the Brush; check the gain shown for each stroke and undo the ones that give nothing;",
        "Clean up specks and fringes, then check the node count (see [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg));",
        "Redraw only the exact shapes (circles, straight lines) in an editor such as [Inkscape](https://inkscape.org);",
        "Look at the logo at its final size, large for print and small for screen.",
      ] },
      { type: "p", text: "For the overview of this workflow, see [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization). If your source is tiny to begin with, start with [how to vectorize a low-resolution logo](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)." },
      { type: "h2", text: "What does VectoFix not do?" },
      { type: "p", text: "It repairs the fidelity of the trace locally. It does not redraw geometry, correct brand colours or clean paths node by node; those steps belong in an editor." },
      { type: "h2", text: "Conclusion: repair, then clean up" },
      { type: "p", text: "Most vectorised logos need a global setting or two, a few local repairs and a cleanup, not a new trace. These figures come from one logo that we drew and degraded ourselves: they show tendencies, not thresholds. [VectoFix](/vectofix/en) offers 3 full-resolution SVG exports to try it on your own logo; the Pro licence is a one-time €39." },
    ],
    faq: [
      { q: "Can I fix a vectorised logo without redrawing it?", a: "Usually yes: test the global settings, repair the damaged zones locally and redraw only the shapes that must be exact." },
      { q: "Why not just trace again with other settings?", a: "It is worth a try, and it is free. In our test Colours at 4 improved the gap, but no global setting made the small text readable; the local repair did." },
      { q: "How do I fix merged letters or filled counters?", a: "Paint the zone with the Brush so that it is re-traced from the original pixels at a finer scale. In our test this brought the counters of a 400 px logo from 6 to 12 of 12." },
      { q: "Will repairs make the file heavier?", a: "Yes. In our test the node count was multiplied by about four in Faithful mode and by about 2.5 in Light mode. Watch the count and clean up." },
      { q: "Can VectoFix fix colours?", a: "It repairs shape fidelity. Check brand colours in your editor, and note that lowering the Colours setting too far merges close colours." },
    ],
  }),
  make({
    slug: "corriger-un-logo-vectorise",
    title: "Comment corriger un logo vectorisé : la méthode de rattrapage rapide",
    metaTitle: "Corriger un logo vectorisé : rattrapage mesuré — VectoFix",
    description: "Lettres fusionnées, contreformes bouchées, petit texte illisible : ce que les réglages globaux et une réparation locale apportent vraiment, avec nos mesures sur VectoFix.",
    image: { src: "/images/blog/vectofix-corriger-logo-vectorise-fr.jpg", alt: "Deux rendus VectoFix du texte d'un logo fictif issu d'un JPEG de 400 px : le trace global garde 6 contreformes sur 12, après réparation du texte au Pinceau 12 sur 12 sont revenues" },
    date: "2026-12-23",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Pour corriger un logo mal vectorisé, essayez d'abord les réglages globaux, qui ne coûtent rien, puis réparez seulement les zones abîmées par un retraçage local, et ne redessinez à la main que les formes qui doivent être exactes. Dans notre test, la réparation locale a rendu les contreformes (les trous) du texte, de 6 à 12 sur 12 pour une source de 400 px, mais elle a aussi multiplié les nœuds par quatre : le nettoyage fait partie de la méthode." },
      { type: "p", text: "Vous avez un logo vectorisé presque juste : une lettre a fusionné, un bord ondule, la petite ligne en italique est illisible. Tout recommencer risque d'abîmer ce qui était déjà bon. Pour les raisons pour lesquelles les logos se vectorisent mal, lisez [pourquoi la vectorisation de logo donne souvent de mauvais résultats](/vectofix/blog/pourquoi-la-vectorisation-de-logo-donne-souvent-de-mauvais-resultats) ; ici, nous mesurons ce que chaque type de réparation apporte vraiment." },
      { type: "h2", text: "Qu'avons-nous testé ?" },
      { type: "p", text: "Nous avons repris le logo fictif de nos mesures précédentes : un anneau orange, les initiales AB, ATELIER BOREAL dans une police à empattements et une petite ligne en italique, en bleu foncé et orange. L'image nette de 1 200 px sert de référence : sur les deux lignes de texte, elle compte 30 formes d'encre séparées et 12 contreformes. Nos sources abîmées sont le même logo en 400 px et en 200 px, enregistré en JPEG à la qualité 30. Tous les tracés viennent du moteur de VectoFix ; l'écart est la différence moyenne par pixel, sur 255, entre le SVG rendu et la référence." },
      { type: "h2", text: "Revectoriser avec d'autres réglages règle-t-il le problème ?" },
      { type: "p", text: "Parfois un peu, et gratuitement : essayez-le en premier. Sur le JPEG de 400 px, le préréglage Aplats par défaut donne 25 formes, 6 contreformes, un écart de 5,35 et 2 909 nœuds. Ensuite :" },
      { type: "ul", items: [
        "Préréglage Détaillé : 24 formes, 8 contreformes, écart 5,22, mais 8 580 nœuds ;",
        "Aplats avec Couleurs sur 3 : 9 contreformes, mais l'écart se dégrade (6,33) ;",
        "Aplats avec Couleurs sur 4 : 27 formes, 9 contreformes, écart 4,52, 1 400 nœuds : le meilleur résultat global ici, et plus léger ;",
        "Aplats avec Couleurs sur 8 : 8 contreformes, écart 4,83.",
      ] },
      { type: "p", text: "Sur le JPEG de 200 px, le tableau est le même en plus dur : le défaut donne 12 formes, 1 contreforme et un écart de 9,07 ; Couleurs sur 4 n'atteint que 8,23 avec toujours 1 contreforme, et sur 3 l'écart saute à 13,38. La meilleure valeur change d'une source à l'autre : testez-en deux ou trois et comparez à fort zoom. Ce qu'aucun réglage global n'a fait dans notre test, c'est rendre lisible la petite ligne en italique." },
      { type: "h2", text: "Qu'apporte une réparation locale ?" },
      { type: "p", text: "Dans VectoFix, le Pinceau retrace seulement la zone que vous peignez, depuis les pixels d'origine, jusqu'à trois fois l'échelle, et ne touche pas au reste du SVG. Nous avons peint les deux lignes de texte, en mode Fidèle :" },
      { type: "ul", items: [
        "JPEG 400 px : contreformes de 6 à 12 sur 12 ; l'écart dans la zone peinte passe de 9,55 à 5,91 (moins 38 %) ; sur tout le logo, de 5,35 à 5,11 ;",
        "JPEG 200 px : contreformes de 1 à 6 sur 12 ; écart de la zone de 12,89 à 7,45 (moins 42 %) ; tout le logo de 9,07 à 8,33 ;",
        "Couleurs sur 4 puis Pinceau sur le texte : écart du logo entier 4,44 à 400 px et 7,56 à 200 px, les meilleurs chiffres du test.",
      ] },
      { type: "p", text: "L'écart du logo entier bouge peu parce que le texte occupe une petite partie de l'image ; c'est l'écart de la zone et le rendu qui montrent le vrai changement. Sur la source de 400 px, la ligne en italique passe d'une bavure à des mots lisibles, et les empattements de ATELIER BOREAL reviennent. À 200 px, la ligne est meilleure mais pas parfaite : 6 contreformes sur 12, ce n'est pas l'original." },
      { type: "h2", text: "Combien coûte la réparation ?" },
      { type: "ul", items: [
        "Les nœuds : le tracé de 400 px passe de 2 909 à 12 272 nœuds, environ quatre fois plus ; le mode Léger donne 7 144 nœuds et 11 contreformes, un compromis raisonnable ;",
        "Les formes en trop : 44 formes d'encre contre 30 dans la référence, surtout de petites taches et des franges autour des lettres que le bruit du JPEG laisse derrière lui ;",
        "Les limites : l'anneau était hors de notre zone peinte et reste aussi irrégulier qu'avant, et une source de 200 px ne rend toujours pas l'original.",
      ] },
      { type: "p", text: "Le Pinceau exploite l'information présente dans votre fichier ; il ne peut pas inventer ce que la compression a détruit. Quand le défaut est géométrique (un anneau, une hampe droite), la réparation locale n'est pas le bon outil : voyez l'étape suivante. Pour approfondir le geste lui-même, lisez [comment réparer un tracé vectoriel sans retracer toute l'image](/vectofix/blog/reparer-un-trace-vectoriel-sans-retracer-toute-l-image)." },
      { type: "h2", text: "Dans quel ordre travailler ?" },
      { type: "ul", items: [
        "Lister les défauts à fort zoom : lettres fusionnées, contreformes bouchées, courbes ondulées, traits fins perdus, taches, dérive de couleur ;",
        "Chercher une meilleure source ; s'il n'y en a pas, vous connaissez le plafond de ce qui est récupérable ;",
        "Tester deux ou trois réglages globaux, surtout Couleurs, et garder le meilleur ;",
        "Peindre au Pinceau seulement les zones abîmées ; regarder le gain affiché pour chaque coup et annuler ceux qui ne donnent rien ;",
        "Nettoyer les taches et les franges, puis vérifier le nombre de nœuds (voir [corriger les petites formes et artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg)) ;",
        "Ne redessiner que les formes exactes (cercles, lignes droites) dans un éditeur comme [Inkscape](https://inkscape.org) ;",
        "Regarder le logo à sa taille finale, grand pour l'impression et petit pour l'écran.",
      ] },
      { type: "p", text: "Pour la vue d'ensemble de ce flux, voyez [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique). Si votre source est minuscule au départ, commencez par [vectoriser un logo basse résolution](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)." },
      { type: "h2", text: "Que ne fait pas VectoFix ?" },
      { type: "p", text: "Il répare localement la fidélité de la vectorisation. Il ne redessine pas la géométrie, ne corrige pas les couleurs de marque et ne nettoie pas les tracés nœud par nœud ; ces étapes relèvent d'un éditeur." },
      { type: "h2", text: "Conclusion : réparer, puis nettoyer" },
      { type: "p", text: "La plupart des logos vectorisés demandent un ou deux réglages globaux, quelques réparations locales et un nettoyage, pas une nouvelle vectorisation. Ces chiffres viennent d'un seul logo, que nous avons dessiné et dégradé nous-mêmes : ils montrent des tendances, pas des seuils. [VectoFix](/vectofix) propose 3 exports SVG en pleine résolution pour essayer sur votre propre logo ; la licence Pro est un achat unique de 39 €." },
    ],
    faq: [
      { q: "Peut-on corriger un logo vectorisé sans le redessiner ?", a: "En général oui : testez les réglages globaux, réparez localement les zones abîmées et ne redessinez que les formes qui doivent être exactes." },
      { q: "Pourquoi ne pas simplement revectoriser avec d'autres réglages ?", a: "Cela vaut le coup d'essayer, et c'est gratuit. Dans notre test, Couleurs sur 4 a amélioré l'écart, mais aucun réglage global n'a rendu le petit texte lisible ; la réparation locale, si." },
      { q: "Comment corriger des lettres fusionnées ou des contreformes bouchées ?", a: "Peignez la zone au Pinceau pour qu'elle soit retracée depuis les pixels d'origine à une échelle plus fine. Dans notre test, cela a fait passer les contreformes d'un logo de 400 px de 6 à 12 sur 12." },
      { q: "Les réparations alourdissent-elles le fichier ?", a: "Oui. Dans notre test, le nombre de nœuds a été multiplié par environ quatre en mode Fidèle et par environ 2,5 en mode Léger. Surveillez le compteur et nettoyez." },
      { q: "VectoFix peut-il corriger les couleurs ?", a: "Il répare la fidélité des formes. Vérifiez les couleurs de marque dans votre éditeur, et notez qu'un réglage Couleurs trop bas fusionne les teintes proches." },
    ],
  }),
  make({
    slug: "how-to-check-an-svg-before-production",
    title: "How to Check an SVG Before Production: 10 Defects, 4 Checks Tested",
    metaTitle: "Check an SVG before production: 4 tests — VectoFix",
    description: "We planted ten defects in a clean SVG and ran four checks: what the screen hides, what outlines and the code reveal, and what an audit tool misses.",
    image: { src: "/images/blog/vectofix-check-svg-production-en.jpg", alt: "The same SVG file twice: on screen the fictional logo looks clean, in outline view a missing side on a letter, a speck and a forgotten white square appear" },
    date: "2026-12-27",
    author: "The VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      { type: "p", text: "To check an SVG before production, compare it with the original at high zoom, switch to outline view, search its code for three words, and confirm its size in the software that will drive the machine. No single check is enough. We planted ten defects in a clean file, one at a time: our fidelity score barely moved, and our own free audit tool flagged only three of them." },
      { type: "p", text: "Production often starts the moment a file looks right on screen, and the screen is precisely the check that hides the most. The idea of quality control for vectors is introduced in [what is vector repair](/vectofix/blog/what-is-vector-repair-guide-to-vector-qa); here we test it, for any use: cutting, engraving, embroidery or print. If your file is going to a laser, also keep [the ten-point laser checklist](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter) at hand." },
      { type: "h2", text: "How did we test?" },
      { type: "p", text: "We took the fictional logo of our previous measurements (an orange ring, the initials AB, ATELIER BOREAL and a small italic line) and traced it at 1,200 px with the VectoFix engine, Flat preset, before the simplification that the app applies afterwards. This starting file has 55 shapes and weighs 73 KB. It scores 99.05 out of 100 for fidelity to the image, and 100 out of 100 in our [free SVG audit tool](/vectofix/audit-svg)." },
      { type: "p", text: "We then made ten copies, each with one defect, and put every copy through four checks: the fidelity score, a render showing outlines only, the audit tool, and a search in the file's code." },
      { type: "h2", text: "What does the screen show?" },
      { type: "p", text: "Almost nothing. The scores of the ten copies stay between 98.74 and 99.19:" },
      { type: "ul", items: [
        "Ring duplicated, two identical shapes stacked: 99.05, no change;",
        "A side missing from the T of ATELIER, a 22 px gap: no change, because a fill closes the shape by itself;",
        "Three specks of 2 px, a white square forgotten on the white background, every curve cut into eight pieces: no change;",
        "Wrong scale, 1,200 mm declared instead of 1,200 px: no change;",
        "Hole of the first A filled in: 99.03;",
        "Curves flattened by removing nodes: 99.01;",
        "Italic line left as live text: 99.03 with the font installed, 98.74 without it, because another font replaces it;",
        "Initials replaced by a pasted pixel image: 99.19, better than the clean file.",
      ] },
      { type: "p", text: "The last line deserves a pause. A pixel copy of the original is faithful by definition, so the score rewards the very defect that leaves a cutter with nothing to follow. As for the filled A, which anyone would notice on a sign, it costs two hundredths of a point: a score is an average over the whole image. Use it to compare two versions of a file, and use your eyes, at high zoom, for letters, holes and circles." },
      { type: "h2", text: "What does the outline view reveal?" },
      { type: "p", text: "In outline view, fills disappear and only the paths remain. In [Inkscape](https://inkscape.org), it is under View, Display Mode, Outline. In our outline render, five of the ten copies gave themselves away: the missing side of the T, the specks, the white square, the lost hole of the A, and the initials, which have no outline at all since they are pixels." },
      { type: "p", text: "Exact duplicates stay hidden even there, because the two lines coincide perfectly. The gesture that finds them is simple: click a shape and move it. If the same one is still underneath, it was doubled. Then undo." },
      { type: "p", text: "Add a second gesture: slide a bright rectangle under the whole drawing. Under our clean file, 0% of it was visible, because the trace contains a white shape covering the entire page. Once that shape was removed, 66% of the colour appeared, and the inside of the letters stayed white: those holes are white patches placed on top, not real holes." },
      { type: "h2", text: "What should you search for in the code?" },
      { type: "p", text: "An SVG is a text file. Open a copy in Notepad or any text editor, press Ctrl+F and look for three things:" },
      { type: "ul", items: [
        "<text: the file contains text that was not converted to outlines, so its look depends on the fonts installed on the other computer;",
        "<image: a pixel image is embedded in your vector file;",
        "width= in the opening svg tag: this is the declared size, and the unit matters as much as the number.",
      ] },
      { type: "p", text: "In our test, this search is the only check that caught the wrong scale: the screen, the outlines and the audit tool saw nothing. A value without a unit is in pixels. By the [CSS definition](https://www.w3.org/TR/css-values-3/#absolute-lengths), an inch holds 96 of them, so our 1,200 px file measures 317.5 mm. Software that counts 72 per inch would make it 423.3 mm. Do not guess: import the file, then measure a part whose size you know." },
      { type: "h2", text: "What does an audit tool catch?" },
      { type: "p", text: "Our tool reads the file in your browser, without sending it anywhere. It flagged three defects out of ten: the open outline (score down to 90), the embedded pixel image (70) and the multiplied nodes, from 1,371 to 10,170 (65). The other seven copies kept 100 out of 100 and the label “Ready for Cutting”." },
      { type: "p", text: "The tool stays within its perimeter: it counts nodes, open paths, embedded images and tiny shapes. It does not know what your logo should look like, and does not look for duplicates, live text or size. A green light from any tool, ours included, means “I found nothing among the things I look for”." },
      { type: "h2", text: "Is a faithful trace ready for production?" },
      { type: "p", text: "Not necessarily. Our starting file has two excellent scores, and still holds three things to settle before cutting vinyl or digitising embroidery:" },
      { type: "ul", items: [
        "16 white or almost white shapes: the full-page background and 15 patches, most of them standing in for holes;",
        "36 distinct colours for a two-colour logo, including 24 dark blues that look like a single one on screen, which is a problem if your software sorts the work by colour;",
        "A size with no unit.",
      ] },
      { type: "p", text: "On a web page, none of this matters. For a machine, all of it does. To turn a white patch into a real hole, see [how to fix broken or incorrect SVG paths](/vectofix/blog/how-to-fix-broken-or-incorrect-svg-paths); for thread and fabric, see [preparing an SVG for embroidery](/vectofix/blog/preparing-an-svg-for-embroidery-avoiding-micro-shapes)." },
      { type: "h2", text: "In what order should you check?" },
      { type: "ul", items: [
        "Compare with the original at high zoom: smallest text, holes, circles, corners;",
        "Switch to outline view, then slide a bright rectangle underneath;",
        "Move the largest shapes to look for duplicates, and undo;",
        "Search the code for <text, <image and width=;",
        "Read the node count and ask whether it fits the drawing (see [why does my SVG have too many nodes](/vectofix/blog/why-does-my-svg-have-too-many-nodes));",
        "Check the size in the final software, on a part you can measure;",
        "Run a small test piece before a long or costly job.",
      ] },
      { type: "p", text: "Then fix at the right level. A wrong shape comes from the trace, so re-trace that zone. A structural fault (open path, duplicate, false hole, live text) belongs in a vector editor. Run the check again after the last export, not before." },
      { type: "h2", text: "What does VectoFix cover, and what does it not?" },
      { type: "p", text: "VectoFix covers the first step and the node count: it compares its trace with your image, shows a score and a damage map, and re-traces the zones you paint. It does not inspect the structure of an SVG made elsewhere: if you open one, it turns it into an image and traces it again." },
      { type: "p", text: "This test also exposed a defect of our own. The tenth copy, with flattened curves, was simply the export of VectoFix 1.0.3: its automatic simplification cut the file from 1,371 to 815 nodes, but turned the ring into facets, and the irregularity of its edge went from 0.61 to 1.05 px, against 0.39 px in the original image. We fixed it in version 1.0.4: on the same logo, 680 nodes, 0.65 px and a score of 99.06. Version 1.0.4 is available both on the Microsoft Store and as an .exe on our site; if yours is older, update it. Whatever the version, look closely at large circles after export." },
      { type: "h2", text: "Conclusion: four checks, because none is enough" },
      { type: "p", text: "The eye finds wrong shapes, outlines find what fills hide, the code gives the size and the live text, and an audit tool counts. Only one of our ten defects escaped all four, the exact duplicate, and moving the shape was enough to find it. These figures come from a single logo that we damaged ourselves: they show what each check can see, not how often each defect occurs. You can try [VectoFix](/vectofix/en) with 3 full-resolution SVG exports; the Pro licence is a one-time €39." },
    ],
    faq: [
      { q: "What should I check in an SVG before production?", a: "Its fidelity to the original at high zoom, its structure in outline view, live text, embedded images and size in the code, then the node count. Finish with a small test piece." },
      { q: "How do I know if my SVG contains a pixel image?", a: "Open a copy in a text editor and search for <image. If the word is there, part of the drawing is made of pixels and has no path to cut." },
      { q: "How do I find duplicate shapes in an SVG?", a: "Click a shape and move it: if an identical one remains underneath, it was doubled. Exact duplicates are invisible on screen and in outline view." },
      { q: "What size is an SVG whose width has no unit?", a: "The value is in pixels, at 96 per inch: 1,200 means 317.5 mm. Always confirm the size in the final software, because some programs count differently." },
      { q: "Is a high fidelity score enough to start production?", a: "No. In our test the file with a pasted pixel image scored higher than the clean one, and a filled letter cost only 0.02 points." },
    ],
  }),
  make({
    slug: "comment-controler-un-svg-avant-production",
    title: "Comment contrôler un SVG avant production : 10 défauts, 4 contrôles testés",
    metaTitle: "Contrôler un SVG avant production : 4 tests — VectoFix",
    description: "Dix défauts glissés dans un SVG propre, quatre contrôles : ce que l'écran cache, ce que les contours et le code révèlent, et ce qu'un outil d'audit ne voit pas.",
    image: { src: "/images/blog/vectofix-controler-svg-production-fr.jpg", alt: "Le même fichier SVG deux fois : à l'écran, le logo fictif paraît propre ; en vue contours apparaissent un côté manquant sur une lettre, une poussière et un carré blanc oublié" },
    date: "2026-12-27",
    author: "L'équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      { type: "p", text: "Pour contrôler un SVG avant production, comparez-le à l'original à fort zoom, passez en vue contours, cherchez trois mots dans son code, puis confirmez sa taille dans le logiciel qui pilotera la machine. Aucun contrôle ne suffit seul. Nous avons glissé dix défauts dans un fichier propre, un par un : notre score de fidélité a à peine bougé, et notre propre outil d'audit gratuit n'en a signalé que trois." },
      { type: "p", text: "La production commence souvent dès qu'un fichier paraît correct à l'écran, alors que l'écran est justement le contrôle qui cache le plus de choses. L'idée d'un contrôle qualité vectoriel est introduite dans [ce qu'est la réparation vectorielle](/vectofix/blog/qu-est-ce-que-la-reparation-vectorielle-guide-vector-qa) ; ici, nous la mettons à l'épreuve, quel que soit l'usage : découpe, gravure, broderie ou impression. Si votre fichier part vers un laser, gardez aussi sous la main [la checklist laser en dix points](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser)." },
      { type: "h2", text: "Comment avons-nous testé ?" },
      { type: "p", text: "Nous avons repris le logo fictif de nos mesures précédentes (un anneau orange, les initiales AB, ATELIER BOREAL et une petite ligne en italique) et nous l'avons vectorisé à 1 200 px avec le moteur de VectoFix, préréglage Aplats, avant la simplification que l'application applique ensuite. Ce fichier de départ compte 55 formes et pèse 73 Ko. Il obtient 99,05 sur 100 en fidélité à l'image, et 100 sur 100 dans notre [outil d'audit SVG gratuit](/vectofix/audit-svg)." },
      { type: "p", text: "Nous en avons ensuite fait dix copies, chacune avec un seul défaut, et chaque copie est passée par quatre contrôles : le score de fidélité, un rendu qui ne montre que les contours, l'outil d'audit et une recherche dans le code du fichier." },
      { type: "h2", text: "Que montre l'écran ?" },
      { type: "p", text: "Presque rien. Les scores des dix copies restent entre 98,74 et 99,19 :" },
      { type: "ul", items: [
        "Anneau en double, deux formes identiques superposées : 99,05, aucun changement ;",
        "Un côté manquant au T de ATELIER, soit une ouverture de 22 px : aucun changement, car un remplissage referme la forme tout seul ;",
        "Trois poussières de 2 px, un carré blanc oublié sur le fond blanc, chaque courbe coupée en huit morceaux : aucun changement ;",
        "Échelle fausse, 1 200 mm déclarés au lieu de 1 200 px : aucun changement ;",
        "Trou du premier A bouché : 99,03 ;",
        "Courbes aplaties par la suppression de nœuds : 99,01 ;",
        "Ligne en italique laissée en texte : 99,03 avec la police installée, 98,74 sans elle, parce qu'une autre police la remplace ;",
        "Initiales remplacées par une image en pixels collée dans le fichier : 99,19, mieux que le fichier propre.",
      ] },
      { type: "p", text: "La dernière ligne mérite qu'on s'y arrête. Une copie en pixels de l'original est fidèle par définition : le score récompense donc le défaut qui ne laisse aucun tracé à suivre à une découpeuse. Quant au A bouché, que n'importe qui remarquerait sur une enseigne, il coûte deux centièmes de point : un score est une moyenne sur toute l'image. Servez-vous-en pour comparer deux versions d'un fichier, et de vos yeux, à fort zoom, pour les lettres, les trous et les cercles." },
      { type: "h2", text: "Que révèle la vue contours ?" },
      { type: "p", text: "En vue contours, les remplissages disparaissent et il ne reste que les tracés. Dans [Inkscape](https://inkscape.org), elle se trouve dans le menu Affichage, sous Mode d'affichage. Dans notre rendu en contours, cinq copies sur dix se sont trahies : le côté manquant du T, les poussières, le carré blanc, le trou disparu du A, et les initiales, qui n'ont plus aucun contour puisqu'elles sont en pixels." },
      { type: "p", text: "Les doublons exacts, eux, restent cachés même là, parce que les deux lignes coïncident parfaitement. Le geste qui les trouve est simple : cliquez sur une forme et déplacez-la. Si la même reste en dessous, elle était en double. Annulez ensuite." },
      { type: "p", text: "Ajoutez un second geste : glissez un rectangle de couleur vive sous tout le dessin. Sous notre fichier propre, on en voyait 0 %, car le tracé contient une forme blanche qui couvre toute la page. Une fois cette forme retirée, 66 % de la couleur est apparue, et l'intérieur des lettres est resté blanc : ces trous sont des pastilles blanches posées par-dessus, pas de vrais trous." },
      { type: "h2", text: "Que faut-il chercher dans le code ?" },
      { type: "p", text: "Un SVG est un fichier texte. Ouvrez-en une copie dans le Bloc-notes ou n'importe quel éditeur de texte, faites Ctrl+F et cherchez trois choses :" },
      { type: "ul", items: [
        "<text : le fichier contient du texte non converti en contours, son apparence dépend donc des polices installées sur l'autre ordinateur ;",
        "<image : une image en pixels est incrustée dans votre fichier vectoriel ;",
        "width= dans la balise svg d'ouverture : c'est la taille déclarée, et l'unité compte autant que le nombre.",
      ] },
      { type: "p", text: "Dans notre test, cette recherche est le seul contrôle qui a repéré l'échelle fausse : l'écran, les contours et l'outil d'audit n'ont rien vu. Une valeur sans unité est en pixels. Selon la [définition CSS](https://www.w3.org/TR/css-values-3/#absolute-lengths), un pouce en contient 96 : notre fichier de 1 200 px mesure donc 317,5 mm. Un logiciel qui en compterait 72 par pouce en ferait 423,3 mm. Ne devinez pas : importez le fichier, puis mesurez un élément dont vous connaissez la taille." },
      { type: "h2", text: "Que repère un outil d'audit ?" },
      { type: "p", text: "Notre outil lit le fichier dans votre navigateur, sans l'envoyer nulle part. Il a signalé trois défauts sur dix : le contour ouvert (note ramenée à 90), l'image en pixels incrustée (70) et les nœuds multipliés, de 1 371 à 10 170 (65). Les sept autres copies ont gardé 100 sur 100 et la mention « Prêt pour la découpe »." },
      { type: "p", text: "L'outil s'en tient à son périmètre : il compte les nœuds, les tracés ouverts, les images incrustées et les formes minuscules. Il ignore à quoi votre logo devrait ressembler, et ne cherche ni les doublons, ni le texte non converti, ni la taille. Le feu vert d'un outil, le nôtre compris, veut dire « je n'ai rien trouvé parmi ce que je cherche »." },
      { type: "h2", text: "Une vectorisation fidèle est-elle prête pour la production ?" },
      { type: "p", text: "Pas forcément. Notre fichier de départ a deux excellentes notes, et contient pourtant trois choses à régler avant une découpe de vinyle ou une numérisation de broderie :" },
      { type: "ul", items: [
        "16 formes blanches ou presque blanches : le fond qui couvre la page et 15 pastilles, dont la plupart tiennent lieu de trous ;",
        "36 couleurs distinctes pour un logo de deux couleurs, dont 24 bleus foncés qui n'en font qu'un à l'écran, ce qui pose problème si votre logiciel trie le travail par couleur ;",
        "Une taille sans unité.",
      ] },
      { type: "p", text: "Sur une page web, rien de tout cela ne compte. Pour une machine, tout compte. Pour transformer une pastille blanche en vrai trou, voyez [comment corriger des tracés SVG cassés ou incorrects](/vectofix/blog/corriger-les-traces-svg-casses-ou-incorrects) ; pour le fil et le tissu, voyez [préparer un SVG pour la broderie](/vectofix/blog/preparer-un-svg-pour-la-broderie-eviter-les-micro-formes)." },
      { type: "h2", text: "Dans quel ordre contrôler ?" },
      { type: "ul", items: [
        "Comparer à l'original à fort zoom : plus petit texte, trous, cercles, angles ;",
        "Passer en vue contours, puis glisser un rectangle de couleur vive dessous ;",
        "Déplacer les plus grandes formes pour chercher des doublons, puis annuler ;",
        "Chercher <text, <image et width= dans le code ;",
        "Lire le nombre de nœuds et se demander s'il correspond au dessin (voir [pourquoi mon SVG a trop de nœuds](/vectofix/blog/pourquoi-mon-svg-a-trop-de-noeuds)) ;",
        "Vérifier la taille dans le logiciel final, sur un élément que vous pouvez mesurer ;",
        "Faire une petite pièce d'essai avant un travail long ou coûteux.",
      ] },
      { type: "p", text: "Corrigez ensuite au bon niveau. Une forme fausse vient de la vectorisation : retracez la zone. Un défaut de structure (tracé ouvert, doublon, faux trou, texte non converti) se règle dans un éditeur vectoriel. Et refaites le contrôle après le dernier export, pas avant." },
      { type: "h2", text: "Que couvre VectoFix, et que ne couvre-t-il pas ?" },
      { type: "p", text: "VectoFix couvre la première étape et le nombre de nœuds : il compare sa vectorisation à votre image, affiche un score et une carte des dégradations, et retrace les zones que vous peignez. Il n'inspecte pas la structure d'un SVG fabriqué ailleurs : si vous en ouvrez un, il le transforme en image et le vectorise à nouveau." },
      { type: "p", text: "Ce test a aussi révélé un défaut chez nous. La dixième copie, aux courbes aplaties, est tout simplement l'export de VectoFix 1.0.3 : sa simplification automatique a ramené le fichier de 1 371 à 815 nœuds, mais elle a taillé l'anneau en facettes, et l'irrégularité de son bord est passée de 0,61 à 1,05 px, contre 0,39 px sur l'image d'origine. Nous l'avons corrigé dans la version 1.0.4 : sur le même logo, 680 nœuds, 0,65 px et un score de 99,06. La version 1.0.4 est disponible sur le Microsoft Store et en .exe sur notre site ; si la vôtre est plus ancienne, mettez-la à jour. Quelle que soit la version, regardez de près les grands cercles après l'export." },
      { type: "h2", text: "Conclusion : quatre contrôles, parce qu'aucun ne suffit" },
      { type: "p", text: "L'œil trouve les formes fausses, les contours montrent ce que les remplissages cachent, le code donne la taille et le texte non converti, et un outil d'audit compte. Un seul de nos dix défauts a échappé aux quatre, le doublon exact, et déplacer la forme a suffi à le trouver. Ces chiffres viennent d'un seul logo, que nous avons abîmé nous-mêmes : ils montrent ce que chaque contrôle peut voir, pas la fréquence de chaque défaut. Vous pouvez essayer [VectoFix](/vectofix) avec 3 exports SVG en pleine résolution ; la licence Pro est un achat unique de 39 €." },
    ],
    faq: [
      { q: "Que vérifier dans un SVG avant production ?", a: "Sa fidélité à l'original à fort zoom, sa structure en vue contours, le texte non converti, les images incrustées et la taille dans le code, puis le nombre de nœuds. Terminez par une petite pièce d'essai." },
      { q: "Comment savoir si mon SVG contient une image en pixels ?", a: "Ouvrez une copie dans un éditeur de texte et cherchez <image. Si le mot y est, une partie du dessin est faite de pixels et n'a aucun tracé à découper." },
      { q: "Comment trouver des formes en double dans un SVG ?", a: "Cliquez sur une forme et déplacez-la : si une forme identique reste en dessous, elle était en double. Les doublons exacts sont invisibles à l'écran comme en vue contours." },
      { q: "Quelle taille fait un SVG dont la largeur n'a pas d'unité ?", a: "La valeur est en pixels, à raison de 96 par pouce : 1 200 donne 317,5 mm. Confirmez toujours la taille dans le logiciel final, car certains programmes comptent autrement." },
      { q: "Un bon score de fidélité suffit-il pour lancer la production ?", a: "Non. Dans notre test, le fichier contenant une image en pixels a obtenu un meilleur score que le fichier propre, et une lettre bouchée n'a coûté que 0,02 point." },
    ],
  }),
];
