/* ==========================================================================
   PROJECTS DATA
   A project is shown only when published is true and it has a title.
   Any stage left as "" is hidden automatically.
   Use "\n\n" inside a text to start a new paragraph.
   Do not publish confidential drawings, parameters, customer or employer data.
   ========================================================================== */
window.PROJECTS = [
  {
    id: "stamping-die-fea-case-study",
    published: true,
    title: "Precision Stamping & Cutting Die — Structural & FEA Validation",
    category: "Tooling & FEA",
    year: "",
    summary: "Case study covering structural support selection, stress/deflection validation, and wear-mitigation concepts for high-load industrial tooling.",
    tools: ["SOLIDWORKS", "SOLIDWORKS Simulation", "Mastercam", "CAD/CAM"],
    highlights: [
      "Comparative material and support-stack evaluation under high press loads",
      "Replaceable retention and serviceability concepts to reduce downtime",
      "Documentation workflow sanitized for public portfolio review"
    ],

    /* Replace the file names with your real ones (case-sensitive) and write alt/caption yourself. */
    media: [
      { type: "image", src: "assets/images/projects/stamping-die/image-1.png",
        alt: "Describe image 1", caption: "Figure 1 — Title" },
      { type: "image", src: "assets/images/projects/stamping-die/image-2.png",
        alt: "Describe image 2", caption: "Figure 2 — Title" },
      { type: "image", src: "assets/images/projects/stamping-die/image-3.png",
        alt: "Describe image 3", caption: "Figure 3 — Title" }
    ],

    stages: {
      overview: "Case study covering structural support selection, stress and deflection validation, and wear-mitigation concepts for high-load industrial tooling (precision stamping and cutting die).",
      challenge: "High-load tooling has to stay structurally stable under press loads while remaining serviceable. Support selection, wear and downtime were the main considerations.",
      analysis: "Materials and support-stack configurations were compared under high press loads. Stress and deflection were evaluated with SOLIDWORKS Simulation to support the selection.",
      design: "Replaceable retention features and serviceability concepts were developed to reduce downtime, together with concepts for mitigating wear.",
      manufacturing: "",
      verification: "",
      results: ""
    }
  }
];
