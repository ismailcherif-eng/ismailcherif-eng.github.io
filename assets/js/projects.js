/* ==========================================================================
   PROJECTS DATA
   A project is shown only when published is true and it has a title.
   Any stage left as "" is hidden automatically.
   Use "\n\n" inside a text to start a new paragraph.
   Do not publish confidential drawings, parameters, customer or employer data.
   ========================================================================== */
window.PROJECTS = [
  {
    id: "injection-mold-fea-case-study",
    published: true,
    title: "8-Cavity Precision Injection Mold — Structural & FEA Validation",
    category: "Tooling & FEA",
    year: "2026",
    summary: "Engineering and FEA validation of a complex 4-cavity hot-runner injection mold built with STAVAX ESR and 40CMD8 steels, featuring multi-circuit cooling manifolds and hydraulic side-core actuation.",
    tools: ["SOLIDWORKS", "SOLIDWORKS Simulation", "Mastercam", "CAD/CAM"],
    highlights: [
      "8-cavity architecture engineered with STAVAX ESR for high-wear/corrosion-resistant molding inserts and 40CMD8 (1.2311 / P20+Ni) pre-hardened steel for structural mold plates",
      "Integrated hot-runner manifold distribution with multi-zone temperature control connectors and dedicated cooling/heating hose routing",
      "Multi-axis hydraulic cylinders and side-action core-pulling mechanisms for complex undercut geometry release",
      "Finite Element Analysis (FEA) validating mold-base deflection, clamping tonnage distribution, and insert stress under high injection pressures",
      "Modular, serviceable manifold and insert retention design sanitized for public portfolio review"
    ],

    /* Replace the file names with your real ones (case-sensitive) and write alt/caption yourself. */
    media: [
      { type: "image", src: "assets/image-1.jpeg",
        alt: "Describe image 1", caption: "mold" },
      { type: "image", src: "assets/image-2.jpeg",
        alt: "Describe image 2", caption: "" },
      { type: "image", src: "assets/image-3.jpeg",
        alt: "Describe image 3", caption: "" }
    ],

    stages: {
      overview: "8-cavity precision injection mold case study covering structural validation, thermal-routing architecture, and hydraulic side-core actuation.",
      challenge: "Maintain mold-base rigidity, uniform clamping/injection pressure distribution, and corrosion/wear resistance across 8 cavities under multi-zone thermal cycling.",
      analysis: "Evaluated STAVAX ESR for cavity/core inserts and 40CMD8 for structural plates using FEA to verify stress, deflection, and hot-runner/cooling manifold loads.",
      design: "Integrated multi-circuit cooling and heating hoses, hot-runner manifold distribution, hydraulic side-core cylinders, and serviceable modular retention.",
      manufacturing: "Prepared CAD/CAM workflows (SOLIDWORKS, Mastercam) for precision machining, EDM, and modular insert replacement.",
      verification: "Validated stress/deflection margins and serviceability constraints via SOLIDWORKS Simulation with sanitized portfolio documentation.",
      results: "Completed structural and FEA baseline for public review with replaceable inserts and reduced maintenance downtime."
    }
  }
];
