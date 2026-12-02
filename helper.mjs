const slidecastRelease = "https://cdn.jsdelivr.net/gh/ccmjs/slidecast@v1.3.2";
const viewerRelease = "https://cdn.jsdelivr.net/gh/ccmjs/pdf_viewer@v2.0.0";
const slidecastComponent = `${slidecastRelease}/ccm.slidecast-1.3.2.min.mjs#sha384-ssPnqOjTu668qGf9p65P3/k7T/bpfe74yeSc8znGC2uON5Ea906unOiJEzrtFw0i`;
const viewerComponent = `${viewerRelease}/ccm.pdf_viewer-2.0.0.min.mjs#sha384-GGBZszyG0GgtJ/vAbsh/qiBkY5kMz8akHlBDUapYfikfxFiwe8q+O6cZs6EeSB2f`;

export const pdf_viewer_config = {
  labels: ["ccm.load", `${viewerRelease}/resources/content.mjs#labels.de`],
};

export const pdf_viewer = (chapter, type = "lecture", title = "Vorlesung", icon = "🧑‍🏫", filename = type) => ({
  id: `${chapter}-${type}`,
  title,
  icon,
  app: ["ccm.start", viewerComponent, {
    pdf: `./${chapter}/${filename}.pdf`,
    ...pdf_viewer_config,
  }],
});

export const slidecast = (chapter, pages) => ({
  id: `${chapter}-lecture`,
  title: "Vorlesung",
  icon: "🧑‍🏫",
  app: ["ccm.start", slidecastComponent, {
    labels: ["ccm.load", `${slidecastRelease}/resources/content.mjs#labels.de`],
    pdf_viewer: ["ccm.component", viewerComponent],
    viewer: pdf_viewer_config,
    pdf: `./${chapter}/lecture.pdf`,
    ignore: {
      slides: Array.from({ length: pages }, (_, i) => ({
        page: i + 1,
        audio: `./${chapter}/slide${String(i + 1).padStart(2, "0")}.mp3`,
      })),
    },
  }],
});
