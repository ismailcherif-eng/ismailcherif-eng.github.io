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
{
    id: "articulated-robot-arm-motion-assembly",
    published: true,
    title: "Articulated Robot Arm — Kinematic Assembly & Motion Study",
    category: "Robotics & Kinematics",
    year: "2026-4-27",
    summary: "Self-initiated SOLIDWORKS assembly and motion study of an articulated robotic arm mounted on a structural platform, featuring multi-link actuation, rotary drive components, and a dual-jaw mechanical gripper.",
    tools: ["SOLIDWORKS", "SOLIDWORKS Motion", "Assembly & Mates", "CAD/CAM"],
    highlights: [
      "Multi-link articulated arm mounted on a rigid base plate and support table with sub-assembly mate hierarchy (Base, Frame, Actuators, X1/X2 linkages)",
      "Rotary drive and linkage architecture incorporating disk-driver and motor-rod elements for joint actuation",
      "Dual-jaw mechanical gripper end-effector configured for pick-and-place / object-handling kinematics",
      "Validated in Étude de mouvement 1 (Motion Study) for articulation clearance, kinematic continuity, and constraint behavior"
    ],
      media: [
      {
        type: "image",src: "assets/robot-arm.jpeg",
        alt: "Articulated robot arm assembly and motion study",
        caption: "3D render"
      }
    ],
    stages: {
      overview: "Independent CAD assembly and motion-study case for an articulated robotic manipulator with a dual-jaw gripper mounted on a bench/platform base.",
      challenge: "Coordinate multi-stage actuator linkages, rotary drive elements, and gripper articulation without collisions while maintaining clear mate definitions.",
      analysis: "Reviewed assembly constraints (Mates), sub-assembly hierarchy (Actuator1, Actuator2, Frame1, disk_driver1, motor_rod), and under-constrained degrees of freedom during motion evaluation.",
      design: "Structured a modular kinematic chain transitioning from a stabilized platform mount through articulated links to a linked dual-jaw end effector.",
      manufacturing: "Prepared parametric part/sub-assembly geometry in SOLIDWORKS (MMGS) suitable for prototype fabrication and iterative linkage refinement.",
      verification: "Executed kinematic motion checks via Étude de mouvement 1 and inspected joint angles and mate interactions prior to portfolio publication.",
      results: "Established a working, self-authored robotic arm baseline with documented kinematic sub-assemblies and sanitized public presentation."
    }
  }
];
