/* ==========================================================================
   PROJECTS DATA
   --------------------------------------------------------------------------
   Add one object per project. A project is shown on the site ONLY when
   published is true. Any stage you leave empty is hidden automatically.
   Use "\n\n" inside a text to create a new paragraph.

   Do not publish confidential drawings, parameters, customer or employer data.

   EXAMPLE (copy it below, remove the comment markers, fill in verified facts):

   {
     id: "project-slug",
     published: true,
     title: "Project title",
     category: "Mold & Tooling",           // free text
     year: "",                              // optional
     summary: "One or two factual sentences.",
     media: [
       { type: "image", src: "assets/images/projects/project-slug/cad-01.webp",
         alt: "Describe what the image shows", caption: "CAD model, isometric view",
         width: 1600, height: 1000 },
       { type: "document", src: "assets/images/projects/project-slug/drawing.pdf",
         caption: "Technical drawing (PDF)" }
     ],
     stages: {
       overview: "", challenge: "", analysis: "", design: "",
       manufacturing: "", verification: "", results: ""
     }
   },
   ========================================================================== */
window.PROJECTS = [

];
