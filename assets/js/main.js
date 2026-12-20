/* ==========================================================================
   Ismail Cherif — Engineering Portfolio — main.js
   Sections: 1 UI · 2 Projects · 3 Workflow · 4 Contact · 5 3D viewer
   ========================================================================== */
(function () {
  'use strict';

  const doc = document.documentElement;
  doc.classList.add('js');

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ 1. UI */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = $('.nav-toggle');
  const navList = $('#primary-nav');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    navList.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  navList.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1120) setMenu(false); });

  // Active section highlight
  const links = $$('a[href^="#"]:not(.nav-cta)', navList);
  const linkMap = {};
  links.forEach((a) => { linkMap[a.getAttribute('href').slice(1)] = a; });
  const spied = Object.keys(linkMap).map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window && spied.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
        const a = linkMap[en.target.id];
        if (a) { a.classList.add('is-active'); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spied.forEach((s) => spy.observe(s));
  }

  // Reveal on scroll
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------------------------------------------------------------- 2. Projects */
  const STAGES = [
    ['overview', 'Project Overview'],
    ['challenge', 'Engineering Challenge'],
    ['analysis', 'Technical Analysis'],
    ['design', 'Design and Engineering Approach'],
    ['manufacturing', 'Manufacturing Strategy'],
    ['verification', 'Technical Verification'],
    ['results', 'Final Results']
  ];

  const el = (tag, props, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => {
      if (v == null || v === '') return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v);
    });
    kids.flat().forEach((k) => { if (k) n.append(k); });
    return n;
  };

  function buildProject(p, index) {
    const headingId = 'proj-' + index;
    const art = el('article', { class: 'project card', id: p.id, 'aria-labelledby': headingId });

    const meta = [p.category, p.year].filter(Boolean).join(' · ');
    art.append(el('header', { class: 'project-head' },
      meta ? el('p', { class: 'project-meta', text: meta }) : null,
      el('h3', { id: headingId, text: p.title }),
      p.summary ? el('p', { text: p.summary }) : null
    ));

    if (Array.isArray(p.media) && p.media.length) {
      const wrap = el('div', { class: 'project-media' });
      p.media.forEach((m) => {
        if (!m || !m.src) return;
        if (m.type === 'document') {
          wrap.append(el('a', { class: 'project-doc', href: m.src, target: '_blank', rel: 'noopener noreferrer', text: (m.caption || 'Open document') + ' ↗' }));
        } else {
          wrap.append(el('figure', {},
            el('img', { src: m.src, alt: m.alt || '', loading: 'lazy', decoding: 'async', width: m.width, height: m.height }),
            m.caption ? el('figcaption', { text: m.caption }) : null
          ));
        }
      });
      if (wrap.children.length) art.append(wrap);
    }

    const grid = el('div', { class: 'stage-grid' });
    STAGES.forEach(([key, label], i) => {
      const text = p.stages && p.stages[key];
      if (!text) return;
      const paragraphs = String(text).split(/\n{2,}/).map((t) => el('p', { text: t.trim() }));
      grid.append(el('section', { class: 'stage' },
        el('h4', {}, el('b', { text: String(i + 1).padStart(2, '0') }), label),
        paragraphs
      ));
    });
    if (grid.children.length) art.append(grid);
    return art;
  }

  (function renderProjects() {
    const host = $('#projects-list');
    const empty = $('#projects-empty');
    if (!host) return;
    const list = (window.PROJECTS || []).filter((p) => p && p.published === true && p.title);
    list.forEach((p, i) => host.append(buildProject(p, i)));
    if (empty && list.length) empty.hidden = true;
  })();

  /* -------------------------------------------------------------- 3. Workflow */
  const WF = [
    { t: 'Concept',
      i: ['Functional requirements', 'Interfaces and boundary conditions', 'Material and process constraints'],
      a: ['Requirement review', 'Concept options', 'Feasibility check against available manufacturing means'],
      o: ['A defined design brief', 'A selected concept'] },
    { t: 'Engineering Design',
      i: ['Selected concept', 'Design brief and constraints'],
      a: ['Parametric part and assembly modelling', 'Tolerance and fit definition', 'Technical drawings'],
      o: ['Manufacturing-ready model', 'Drawing package'] },
    { t: 'Technical Analysis',
      i: ['Draft model and drawings'],
      a: ['Manufacturability review', 'Tolerance and fit checks', 'Identification of risk features', 'Comparison of alternatives'],
      o: ['Documented design decisions', 'Revised, released geometry'] },
    { t: 'CAD / CAM Programming',
      i: ['Released geometry', 'Machine and tooling constraints'],
      a: ['Machining strategy definition', 'Toolpaths in Mastercam, SolidCAM or WorkNC', 'Simulation and verification', 'Post-processing'],
      o: ['Verified CNC programs', 'Set-up information'] },
    { t: 'Manufacturing',
      i: ['Verified CNC programs', 'Material, tooling and fixtures'],
      a: ['Set-up and workholding', 'CNC milling', 'Wire EDM where required', 'Process monitoring'],
      o: ['Machined components or tooling'] },
    { t: 'Inspection & Validation',
      i: ['Manufactured part', 'Drawing requirements'],
      a: ['Inspection against drawing requirements', 'Comparison of result with design intent', 'Documentation of deviations'],
      o: ['Validated part', 'Feedback to design and programming'] }
  ];

  (function initWorkflow() {
    const steps = $$('.wf-step');
    const panel = $('#wf-panel');
    if (!steps.length || !panel) return;
    const fill = (id, items) => {
      const ul = $(id);
      ul.textContent = '';
      items.forEach((t) => ul.append(el('li', { text: t })));
    };
    const select = (idx) => {
      steps.forEach((b, j) => b.setAttribute('aria-pressed', String(idx === j)));
      const d = WF[idx];
      $('#wf-title').textContent = String(idx + 1).padStart(2, '0') + ' — ' + d.t;
      fill('#wf-in', d.i); fill('#wf-act', d.a); fill('#wf-out', d.o);
      panel.hidden = false;
    };
    steps.forEach((b, i) => b.addEventListener('click', () => select(i)));
    select(0);
  })();

  /* --------------------------------------------------------------- 4. Contact */
  (function initContact() {
    const btn = $('#copy-email');
    const msg = $('#copy-status');
    if (!btn || !msg) return;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.email);
        msg.textContent = 'Email address copied.';
      } catch (e) {
        msg.textContent = 'Copying is not available in this browser. Please copy the address manually.';
      }
    });
  })();

  /* ------------------------------------------------------------ 5. 3D viewer */
  function initViewer() {
    const root = $('#viewer');
    if (!root) return;

    const stage = $('.viewer-stage', root);
    const overlay = $('#viewer-overlay');
    const bar = $('#viewer-progress');
    const pct = $('#viewer-percent');
    const errText = $('#viewer-error-text');
    const DEFAULT_ERR = errText.textContent;
    const url = root.dataset.model || 'assets/models/featured-part.glb';
    const btn = {
      zin: $('#tb-zoom-in'), zout: $('#tb-zoom-out'), pan: $('#tb-pan'),
      auto: $('#tb-auto'), reset: $('#tb-reset'), fs: $('#tb-fs')
    };

    let api = null, started = false, cleanup = null;
    let autoRotate = !reduceMotion;
    let panMode = false;

    // Optional caption
    if (root.dataset.title) {
      $('#viewer-caption').hidden = false;
      $('#viewer-caption-title').textContent = root.dataset.title;
      $('#viewer-caption-text').textContent = root.dataset.description || '';
    }

    const setState = (s) => {
      overlay.dataset.state = s;
      const ready = s === 'ready';
      Object.values(btn).forEach((b) => { b.disabled = !ready; });
    };
    const setProgress = (f) => {
      bar.style.width = Math.round(f * 100) + '%';
      pct.textContent = f > 0 ? Math.round(f * 100) + '%' : '';
    };
    const fail = (message) => {
      if (cleanup) { cleanup(); cleanup = null; }
      api = null;
      errText.textContent = message || DEFAULT_ERR;
      setState('error');
    };

    function setAuto(on) { autoRotate = on; btn.auto.setAttribute('aria-pressed', String(on)); if (api) api.setAuto(on); }
    function setPan(on) { panMode = on; btn.pan.setAttribute('aria-pressed', String(on)); if (api) api.setPan(on); }

    /* ---- Toolbar wiring (attached once; actions are no-ops until ready) ---- */
    btn.zin.addEventListener('click', () => api && api.zoom(0.72));
    btn.zout.addEventListener('click', () => api && api.zoom(1 / 0.72));
    btn.reset.addEventListener('click', () => api && api.reset());
    btn.auto.addEventListener('click', () => setAuto(!autoRotate));
    btn.pan.addEventListener('click', () => setPan(!panMode));

    // Full screen (native API, with a CSS fallback for browsers that lack it, e.g. iPhone Safari)
    const isFs = () => document.fullscreenElement === root || root.classList.contains('is-expanded');
    const syncFs = () => {
      const on = isFs();
      btn.fs.setAttribute('aria-pressed', String(on));
      btn.fs.setAttribute('aria-label', on ? 'Exit full screen' : 'Enter full screen');
      btn.fs.title = on ? 'Exit full screen' : 'Full screen';
    };
    const collapse = () => {
      root.classList.remove('is-expanded');
      document.body.classList.remove('no-scroll');
      syncFs();
    };
    btn.fs.addEventListener('click', () => {
      if (isFs()) {
        if (document.fullscreenElement) document.exitFullscreen();
        collapse();
        return;
      }
      const expand = () => { root.classList.add('is-expanded'); document.body.classList.add('no-scroll'); syncFs(); };
      if (root.requestFullscreen) root.requestFullscreen().catch(expand); else expand();
    });
    document.addEventListener('fullscreenchange', syncFs);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('is-expanded')) collapse(); });

    $('#viewer-retry').addEventListener('click', () => { started = false; start(); });

    /* ---- Loading ---- */
    async function start() {
      if (started) return;
      started = true;
      setState('loading');
      setProgress(0);

      // 1) Is there a model file at all? (avoids downloading the 3D engine for nothing)
      let status = 0;
      try {
        let r = await fetch(url, { method: 'HEAD', cache: 'no-cache' });
        if (r.status === 405) r = await fetch(url, { cache: 'no-cache' });
        status = r.status;
      } catch (e) {
        console.info('[viewer] Could not reach model path:', url, e);
        return fail();
      }
      if (status === 404) {
        console.info('[viewer] No model found at "' + url + '". Add a GLB file there to enable the viewer.');
        return setState('empty');
      }
      if (status < 200 || status >= 300) return fail();

      // 2) Load the pinned Three.js build lazily
      let THREE, OrbitControls, GLTFLoader, RoomEnvironment;
      try {
        const mods = await Promise.all([
          import('three'),
          import('three/addons/controls/OrbitControls.js'),
          import('three/addons/loaders/GLTFLoader.js'),
          import('three/addons/environments/RoomEnvironment.js')
        ]);
        THREE = mods[0];
        OrbitControls = mods[1].OrbitControls;
        GLTFLoader = mods[2].GLTFLoader;
        RoomEnvironment = mods[3].RoomEnvironment;
      } catch (e) {
        console.error('[viewer] 3D engine failed to load', e);
        return fail('The 3D engine could not be loaded. Please check your connection and try again.');
      }

      // 3) Renderer / scene
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch (e) {
        return fail('3D graphics (WebGL) are not available in this browser or device.');
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      renderer.setClearColor(0x000000, 0);

      const canvas = renderer.domElement;
      canvas.tabIndex = 0;
      canvas.setAttribute('aria-label', 'Interactive 3D model viewer');
      canvas.setAttribute('aria-describedby', 'viewer-hint');
      stage.prepend(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 1000);
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      const key = new THREE.DirectionalLight(0xffffff, 1.1);
      key.position.set(2, 4, 3);
      scene.add(key);

      const controls = new OrbitControls(camera, canvas);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.screenSpacePanning = true;
      controls.rotateSpeed = 0.8;
      controls.listenToKeyEvents(canvas);

      let raf = 0, idle = 0, visible = true, tween = null;
      let modelSize = 1, defaultDir = new THREE.Vector3(0.8, 0.55, 0.9).normalize();

      const tick = (now) => {
        raf = 0;
        if (!visible || document.hidden) return;
        if (tween) {
          let k = Math.min(1, (now - tween.t0) / tween.dur);
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          camera.position.lerpVectors(tween.p0, tween.p1, e);
          controls.target.lerpVectors(tween.c0, tween.c1, e);
          if (k === 1) tween = null;
          idle = 0;
        }
        const changed = controls.update();
        renderer.render(scene, camera);
        idle = (changed || controls.autoRotate || tween) ? 0 : idle + 1;
        if (idle < 30) raf = requestAnimationFrame(tick);
      };
      const kick = () => { idle = 0; if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick); };

      controls.addEventListener('change', kick);
      controls.addEventListener('start', () => { if (autoRotate) setAuto(false); kick(); });

      const resize = () => {
        const w = stage.clientWidth, h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        kick();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(stage);
      resize();

      const io = 'IntersectionObserver' in window ? new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) kick(); }) : null;
      if (io) io.observe(root);
      const onVis = () => kick();
      document.addEventListener('visibilitychange', onVis);

      canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail('The 3D display was interrupted. Please try again.'); });

      let modelRoot = null;
      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        if (io) io.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        controls.dispose();
        if (modelRoot) modelRoot.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        });
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        canvas.remove();
      };

      // 4) Load the model
      let gltf;
      try {
        gltf = await new Promise((resolve, reject) => {
          new GLTFLoader().load(url, resolve, (ev) => { if (ev.lengthComputable) setProgress(ev.loaded / ev.total); }, reject);
        });
      } catch (e) {
        console.error('[viewer] Model failed to load', e);
        return fail('The model file could not be read. It must be a valid GLB or glTF file.');
      }

      modelRoot = gltf.scene;
      const box = new THREE.Box3().setFromObject(modelRoot);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      modelRoot.position.sub(center);
      scene.add(modelRoot);
      modelSize = Math.max(size.x, size.y, size.z) || 1;

      const grid = new THREE.GridHelper(modelSize * 3, 24, 0x6a778a, 0x394659);
      grid.position.y = -size.y / 2;
      grid.material.transparent = true;
      grid.material.opacity = 0.35;
      scene.add(grid);

      const frameDistance = () => {
        const fov = (camera.fov * Math.PI) / 180;
        const base = (modelSize / 2) / Math.tan(fov / 2) * 1.9;
        return base * Math.max(1, 0.95 / camera.aspect);
      };
      const home = () => defaultDir.clone().multiplyScalar(frameDistance());

      const d0 = frameDistance();
      camera.near = d0 / 100;
      camera.far = d0 * 100;
      camera.updateProjectionMatrix();
      camera.position.copy(home());
      controls.target.set(0, 0, 0);
      controls.minDistance = d0 * 0.15;
      controls.maxDistance = d0 * 4;
      controls.update();

      const go = (pos, target) => {
        if (reduceMotion) {
          camera.position.copy(pos); controls.target.copy(target); controls.update(); kick(); return;
        }
        tween = { t0: performance.now(), dur: 450, p0: camera.position.clone(), c0: controls.target.clone(), p1: pos.clone(), c1: target.clone() };
        kick();
      };

      api = {
        zoom(f) {
          const dir = camera.position.clone().sub(controls.target);
          const d = Math.min(controls.maxDistance, Math.max(controls.minDistance, dir.length() * f));
          dir.setLength(d);
          go(controls.target.clone().add(dir), controls.target.clone());
        },
        reset() { go(home(), new THREE.Vector3()); },
        setAuto(on) { controls.autoRotate
