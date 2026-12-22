import fall2026 from './assets/newsletters/fall-2026.pdf'
import fall2026Cover from './assets/newsletters/fall-2026-cover.jpg'

// NEWSLETTERS -----------------------------
// Each entry becomes a card on the Newsletter page (/newsletter). The first one is the big "Latest" one.
//
// To add a new newsletter:
//   1. Put the PDF in src/content/assets/newsletters/ (all lowercase, no spaces, like spring-2027.pdf).
//      Keep it under about 15 MB: in Canva, download it as "PDF Standard", not "PDF Print".
//   2. Add an import line for it at the top of this file, like the ones above.
//   3. Copy one { ... } block, paste it at the TOP of the list, and fill it in.
//        title       - e.g. "Spring 2027"
//        description - one or two sentences on what's inside
//        pdf         - the name from your import line (no quotes)
//        cover       - optional: a picture of the first page, imported the same way.
//                      Leave this line out and the card shows the title instead.
export const NewsletterList = [
    {
        title: "Fall 2026",
        description: "Flare's summer at the Formula Sun Grand Prix and American Solar Challenge, ten years of Solar Gators, our fall fundraiser, and a first look at Blaze, our fifth car.",
        pdf: fall2026,
        cover: fall2026Cover,
    },
]
