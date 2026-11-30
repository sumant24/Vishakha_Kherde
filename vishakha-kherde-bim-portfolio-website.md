# BIM Portfolio Website: Vishakha Kherde
**Redesign brief, content and ready-to-use code (Light Theme)**

---

## Part 1: Senior Architect's Review of the Current Portfolio

I reviewed all 10 slides: Cover, About, Contents, Revit 01/02/03, Navisworks 04, Enscape 05, Rhino 06 and Thank You. The work itself is solid for a fresh graduate with a BIM certification. The presentation, however, undersells it. Here is what a hiring architect or BIM manager will notice.

### What is working
| Area | Strength |
|---|---|
| **Software range** | Revit, Navisworks, Enscape, Rhino, ACC, Dynamo, Robot and BIMTrack cover the full BIM pipeline: modeling, coordination, visualization and computation. |
| **Revit sheets** | These are real construction documents: plans, elevations, sections, door schedules, legends and title blocks. This shows documentation discipline, not just modeling. |
| **Navisworks** | Clash circles on MEP and structure (yellow pipes vs. beams) prove hands-on coordination, which is the most employable BIM skill. |
| **Enscape renders** | The lobby and reception interiors are the strongest visuals: good material palette (black marble, walnut slats, brass lights) and believable lighting. |
| **Rhino** | The parametric canopy and wave-roof forms show design thinking beyond the box. |
| **Colour palette** | Deep green with warm beige is calm and professional. Keep it. |

### Critical issues to fix
1. **Placeholder text is visible.** The About slide says "Start Date - End Date", "Organization 2" and "20xx | xxxxxxxxx". The Revit title blocks show "Owner" and "Project Name". A recruiter reads this as unfinished work. **This is the #1 fix.**
2. **Identity conflict.** The headline says *BIM Engineer*, the bio says *aiming to be a Junior Architect*, and the bio lists AutoCAD and SketchUp, which are missing from the software grid, while Rhino is shown but not listed. Pick one positioning. The site below uses **"Architect & BIM Professional"**, which honestly fits a B.Arch graduate with BIM certification.
3. **Contents numbering is broken.** It shows 01 → 04 → 05 → 06 while three Revit slides exist (01, 02, 03). Navigation feels sloppy.
4. **The cover uses stock building photos, not your work.** The first impression should be your best render (the reception lobby).
5. **Academy branding dominates.** The TechnoStruct logo appears on most slides. Credit the academy once in Education; the portfolio should be about you.
6. **No project narrative.** Every slide is images plus one generic paragraph. Each project needs a brief, typology, area, your role, tools, LOD and deliverables.
7. **Label mismatch.** The Enscape slide says "residential projects", but the renders show a commercial office lobby (reception, department directory, stilt parking).
8. **Off-topic content.** The jewellery ring in Rhino does not belong in a BIM portfolio. Replace it or move it to a "Explorations" note.
9. **Raw software screenshots.** Full UI chrome (toolbars, layer panels) looks like a screen grab, not a presentation. Crop to the model or export clean views; keep at most one UI shot as proof of process.
10. **Navisworks lacks numbers.** BIM managers look for metrics: number of clash tests, disciplines, clashes found and resolved, tolerance used.
11. **Typography is mixed.** Garamond-style serif sits beside heavy Arial Bold banners. One serif plus one sans, used consistently, will look far more professional.
12. **Weak closing.** "THANK YOU!!" with quotes around your name. Replace with a clear call to action: *"Open to Junior Architect / BIM Modeler roles."*

### Redesign strategy
- **Lead with work, not decoration.** The hero shows your best render and a one-line positioning statement.
- **Organise by project, tagged by software,** so a visitor can filter "Revit", "Navisworks", "Enscape" or "Rhino".
- **Show the BIM workflow** (Model → Coordinate → Visualise → Document) as a process strip. This tells a BIM manager you understand the pipeline, not just the tools.
- **Light, architectural aesthetic:** warm paper-white background, deep green ink, beige panels, fine hairline rules like drawing sheets, generous white space.

---

## Part 2: Design System (Light Theme)

### Colour tokens
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FAF8F4` | Page background (warm drafting-paper white) |
| `--surface` | `#FFFFFF` | Cards |
| `--sand` | `#EFE6DA` | Section panels, tags (from your slide banners) |
| `--ink` | `#1E3D34` | Headings, primary text (your existing deep green) |
| `--text` | `#3C4743` | Body text |
| `--muted` | `#7A837F` | Captions, meta |
| `--line` | `#E2DCD2` | Hairline borders, grid lines |
| `--accent` | `#B8693D` | Small accents, links on hover (warm terracotta, a muted version of the orange) |

### Typography
- **Headings:** *Cormorant Garamond* (600), which continues the serif you already use.
- **Body and UI:** *Inter* (400/500/600).
- **Labels:** Inter, uppercase, 0.14em letter-spacing, 12px, like drawing annotations.

### Layout rules
- Max width 1200px, 24px gutters (16px on mobile).
- 8px spacing scale; sections separated by 120px on desktop and 72px on mobile.
- Images: 4px radius, 1px `--line` border, like mounted prints.
- Section headers numbered `01 / About`, echoing sheet numbering (A101, A102).

---

## Part 3: Sitemap & Content

1. **Navigation:** VK monogram · About · Skills · Projects · Workflow · Contact
2. **Hero:** "Designing in detail. Coordinating in BIM." + name, role, Nagpur, two buttons (View Projects / Download CV), lobby render
3. **About:** cleaned bio (below) + quick facts
4. **Software & Skills:** grouped by Modeling / Coordination / Visualization / Analysis & Automation
5. **Experience & Education:** timeline
6. **Selected Projects:** filterable grid; each card opens a detail
7. **BIM Workflow:** 4-step strip
8. **Contact:** call to action and details

### Cleaned "About" copy
> Passionate and detail-oriented Architecture graduate with a strong foundation in architectural design, planning, drafting and visualization. Proficient in AutoCAD, SketchUp, Revit and the wider BIM workflow, including coordination in Navisworks and real-time rendering in Enscape. Skilled in preparing technical drawings, developing creative design solutions and producing presentation-quality architectural documentation.
>
> I bring a strong understanding of sustainable design principles and a keen eye for functionality and aesthetics. A collaborative team player with clear communication and problem-solving skills, I am eager to begin my career as a Junior Architect, learning from experienced professionals and contributing thoughtful, functional and impactful architectural solutions.

### Projects (from your slides)
| # | Project | Typology | Tools | What to show |
|---|---|---|---|---|
| 01 | Shop Design | Commercial, single storey | Revit | Zoning plan, ground floor, 4 elevations, door schedule, 2 renders |
| 02 | Café | Hospitality, deck seating | Revit | Floor plan, 2 sections, 3D view, 3 renders |
| 03 | Row Housing (Internship) | Residential, G+1 | Revit | Level 1 & 2 plans (A101), elevations (A102), unit plan (A103), 3 renders |
| 04 | BIM Coordination | Multi-storey MEP + structure | Navisworks | Overall model, 3 clash views, clash report summary |
| 05 | Office Lobby & Reception | Commercial interior | Enscape | 4 renders: parking lobby, lift lobby, stair, reception |
| 06 | Parametric Forms | Canopy, hospital façade, wave roof | Rhino | 3 clean renders (drop the ring) |

### Image files to export
Put these in an `images/` folder next to `index.html` (JPG, 1600px wide, under 400 KB each):

```
images/hero-lobby.jpg        images/coord-1.jpg
images/profile.jpg           images/coord-2.jpg
images/shop-1.jpg            images/lobby-1.jpg
images/shop-sheet.jpg        images/lobby-2.jpg
images/cafe-1.jpg            images/rhino-canopy.jpg
images/cafe-sheet.jpg        images/rhino-facade.jpg
images/rowhouse-1.jpg        images/rhino-wave.jpg
images/rowhouse-sheet.jpg
```

If an image is missing, the site shows a neat beige placeholder instead of a broken icon.

---

## Part 4: Complete Website Code

Copy everything below into a file named **`index.html`**, add your `images/` folder, and open it in a browser. It is a single file with no build step, so it can go straight onto GitHub Pages, Netlify or Vercel.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vishakha Kherde | Architect & BIM Professional</title>
<meta name="description" content="BIM portfolio of Vishakha Kherde: Revit documentation, Navisworks coordination, Enscape visualization and Rhino modeling. Nagpur, India.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{
    --paper:#FAF8F4; --surface:#FFFFFF; --sand:#EFE6DA; --ink:#1E3D34;
    --text:#3C4743; --muted:#7A837F; --line:#E2DCD2; --accent:#B8693D;
    --serif:'Cormorant Garamond',Georgia,serif; --sans:'Inter',system-ui,sans-serif;
    --max:1200px;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{background:var(--paper);color:var(--text);font-family:var(--sans);font-size:16px;line-height:1.7;-webkit-font-smoothing:antialiased}
  img{display:block;max-width:100%}
  a{color:inherit;text-decoration:none}
  .wrap{max-width:var(--max);margin:0 auto;padding:0 24px}
  .label{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:500}
  h1,h2,h3{font-family:var(--serif);color:var(--ink);font-weight:600;line-height:1.1}
  h2{font-size:clamp(34px,5vw,52px);margin:10px 0 24px}
  h3{font-size:26px}
  section{padding:120px 0;border-top:1px solid var(--line)}
  .sec-head{display:flex;gap:14px;align-items:center}
  .sec-head .num{font-family:var(--serif);font-size:20px;color:var(--accent)}

  /* image fallback */
  .ph{background:var(--sand) repeating-linear-gradient(45deg,transparent 0 14px,rgba(30,61,52,.04) 14px 15px);border:1px solid var(--line);border-radius:4px;overflow:hidden;position:relative}
  .ph img{width:100%;height:100%;object-fit:cover}
  .ph img.broken{display:none}
  .ph::after{content:attr(data-label);position:absolute;inset:auto 12px 10px auto;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}

  /* nav */
  nav{position:sticky;top:0;z-index:50;background:rgba(250,248,244,.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
  nav .wrap{display:flex;justify-content:space-between;align-items:center;height:68px}
  .mono{font-family:var(--serif);font-size:26px;font-weight:700;color:var(--ink);letter-spacing:.04em}
  .links{display:flex;gap:30px;font-size:14px;font-weight:500}
  .links a{color:var(--text);transition:color .2s}
  .links a:hover{color:var(--accent)}
  .menu-btn{display:none;background:none;border:1px solid var(--line);border-radius:4px;padding:6px 10px;font:inherit;color:var(--ink);cursor:pointer}

  /* hero */
  .hero{padding:80px 0 100px;border:0}
  .hero-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:56px;align-items:center}
  .hero h1{font-size:clamp(46px,7vw,88px);margin:18px 0}
  .hero h1 em{font-style:italic;color:var(--accent);font-weight:500}
  .hero p.lead{font-size:18px;max-width:460px;margin-bottom:32px}
  .meta{display:flex;gap:28px;margin-bottom:36px;flex-wrap:wrap}
  .meta div strong{display:block;font-family:var(--serif);font-size:22px;color:var(--ink);font-weight:600}
  .btns{display:flex;gap:12px;flex-wrap:wrap}
  .btn{display:inline-block;padding:13px 26px;border-radius:2px;font-size:14px;font-weight:600;letter-spacing:.03em;transition:all .2s}
  .btn-dark{background:var(--ink);color:#fff}
  .btn-dark:hover{background:var(--accent)}
  .btn-line{border:1px solid var(--ink);color:var(--ink)}
  .btn-line:hover{background:var(--ink);color:#fff}
  .hero .ph{aspect-ratio:4/3.2}
  .hero-cap{display:flex;justify-content:space-between;margin-top:10px}

  /* about */
  .about-grid{display:grid;grid-template-columns:320px 1fr;gap:64px}
  .about-grid .ph{aspect-ratio:4/5}
  .about-text p{margin-bottom:18px;font-size:17px}
  .facts{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line);margin-top:32px;background:var(--surface)}
  .facts div{padding:20px;border-right:1px solid var(--line)}
  .facts div:last-child{border-right:0}
  .facts strong{display:block;font-family:var(--serif);font-size:24px;color:var(--ink)}

  /* skills */
  .skills{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
  .skill-card{background:var(--surface);border:1px solid var(--line);padding:28px;border-radius:4px}
  .skill-card h3{font-size:22px;margin:10px 0 14px}
  .chips{display:flex;flex-wrap:wrap;gap:8px}
  .chip{background:var(--sand);color:var(--ink);font-size:13px;padding:5px 12px;border-radius:20px;font-weight:500}

  /* timeline */
  .tl-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px}
  .tl-item{border-left:1px solid var(--line);padding:0 0 32px 28px;position:relative}
  .tl-item::before{content:"";position:absolute;left:-5px;top:8px;width:9px;height:9px;background:var(--paper);border:2px solid var(--accent);border-radius:50%}
  .tl-item h3{font-size:22px}
  .tl-item .when{font-size:13px;color:var(--accent);font-weight:600}

  /* projects */
  .filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:40px}
  .filters button{font:500 14px var(--sans);background:transparent;border:1px solid var(--line);color:var(--text);padding:8px 18px;border-radius:20px;cursor:pointer;transition:all .2s}
  .filters button.active,.filters button:hover{background:var(--ink);border-color:var(--ink);color:#fff}
  .projects{display:grid;grid-template-columns:repeat(2,1fr);gap:40px 32px}
  .project{cursor:pointer}
  .project .ph{aspect-ratio:16/10;transition:transform .4s}
  .project:hover .ph{transform:translateY(-4px)}
  .project .info{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px;gap:12px}
  .project h3{font-size:28px}
  .project p{color:var(--muted);font-size:15px;margin-top:4px}
  .project.hide{display:none}

  /* modal */
  .modal{position:fixed;inset:0;background:rgba(30,61,52,.35);display:none;align-items:center;justify-content:center;z-index:100;padding:24px}
  .modal.open{display:flex}
  .modal-box{background:var(--paper);max-width:980px;width:100%;max-height:90vh;overflow:auto;border-radius:4px;padding:40px;position:relative}
  .modal-close{position:absolute;top:16px;right:16px;background:none;border:1px solid var(--line);width:38px;height:38px;border-radius:50%;font-size:20px;cursor:pointer;color:var(--ink)}
  .spec{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line);margin:24px 0;background:var(--surface)}
  .spec div{padding:14px 16px;border-right:1px solid var(--line);font-size:14px}
  .spec div:last-child{border-right:0}
  .spec strong{display:block;color:var(--ink)}
  .gallery{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px}
  .gallery .ph{aspect-ratio:16/10}

  /* workflow */
  .flow{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line);background:var(--surface)}
  .step{padding:36px 28px;border-right:1px solid var(--line)}
  .step:last-child{border-right:0}
  .step .n{font-family:var(--serif);font-size:44px;color:var(--sand);-webkit-text-stroke:1px var(--accent);line-height:1}
  .step h3{font-size:24px;margin:16px 0 8px}
  .step p{font-size:15px}

  /* contact */
  .contact{background:var(--sand);border:0}
  .contact-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:64px;align-items:end}
  .contact h2{font-size:clamp(40px,6vw,68px)}
  .c-list a,.c-list span{display:flex;justify-content:space-between;padding:18px 0;border-bottom:1px solid rgba(30,61,52,.18);font-size:16px;color:var(--ink);gap:16px}
  .c-list a:hover{color:var(--accent)}
  footer{padding:28px 0;font-size:13px;color:var(--muted);background:var(--sand);border-top:1px solid rgba(30,61,52,.12)}
  footer .wrap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}

  /* reveal */
  .reveal{opacity:0;transform:translateY(24px);transition:opacity .8s,transform .8s}
  .reveal.in{opacity:1;transform:none}
  @media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none}html{scroll-behavior:auto}}

  /* responsive */
  @media (max-width:960px){
    .hero-grid,.about-grid,.tl-grid,.contact-grid{grid-template-columns:1fr;gap:40px}
    .about-grid .ph{max-width:300px}
    .skills{grid-template-columns:1fr 1fr}
    .flow{grid-template-columns:1fr 1fr}
    .step:nth-child(2){border-right:0}
    .step:nth-child(-n+2){border-bottom:1px solid var(--line)}
  }
  @media (max-width:680px){
    .wrap{padding:0 16px}
    section{padding:72px 0}
    .links{display:none;position:absolute;top:68px;left:0;right:0;background:var(--paper);flex-direction:column;gap:0;border-bottom:1px solid var(--line)}
    .links.open{display:flex}
    .links a{padding:14px 16px;border-top:1px solid var(--line)}
    .menu-btn{display:block}
    .skills,.projects,.flow,.gallery{grid-template-columns:1fr}
    .step{border-right:0;border-bottom:1px solid var(--line)}
    .facts,.spec{grid-template-columns:1fr 1fr}
    .facts div,.spec div{border-bottom:1px solid var(--line)}
    .modal-box{padding:28px 20px}
  }
</style>
</head>
<body>

<nav>
  <div class="wrap">
    <a href="#top" class="mono">VK</a>
    <button class="menu-btn" aria-label="Menu" onclick="document.querySelector('.links').classList.toggle('open')">Menu</button>
    <div class="links">
      <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a>
      <a href="#workflow">Workflow</a><a href="#contact">Contact</a>
    </div>
  </div>
</nav>

<!-- HERO -->
<header class="hero" id="top">
  <div class="wrap hero-grid">
    <div class="reveal">
      <span class="label">BIM Portfolio · 2026</span>
      <h1>Designing in detail. <em>Coordinating</em> in BIM.</h1>
      <p class="lead">I'm Vishakha Kherde, an Architecture graduate and BIM professional turning design intent into coordinated, buildable models.</p>
      <div class="meta">
        <div><span class="label">Role</span><strong>Architect &amp; BIM</strong></div>
        <div><span class="label">Based in</span><strong>Nagpur, India</strong></div>
        <div><span class="label">Status</span><strong>Open to work</strong></div>
      </div>
      <div class="btns">
        <a href="#projects" class="btn btn-dark">View Projects</a>
        <a href="cv.pdf" class="btn btn-line" download>Download CV</a>
      </div>
    </div>
    <div class="reveal">
      <div class="ph" data-label="Office lobby · Enscape"><img src="images/hero-lobby.jpg" alt="Office reception lobby render with marble and walnut finishes"></div>
      <div class="hero-cap"><span class="label">Featured · Office Lobby &amp; Reception</span><span class="label">Enscape</span></div>
    </div>
  </div>
</header>

<!-- ABOUT -->
<section id="about">
  <div class="wrap about-grid">
    <div class="ph reveal" data-label="Portrait"><img src="images/profile.jpg" alt="Portrait of Vishakha Kherde"></div>
    <div class="about-text reveal">
      <div class="sec-head"><span class="num">01</span><span class="label">About me</span></div>
      <h2>Architecture, built on information.</h2>
      <p>Passionate and detail-oriented Architecture graduate with a strong foundation in architectural design, planning, drafting and visualization. Proficient in AutoCAD, SketchUp, Revit and the wider BIM workflow, including coordination in Navisworks and real-time rendering in Enscape. Skilled in preparing technical drawings, developing creative design solutions and producing presentation-quality architectural documentation.</p>
      <p>I bring a strong understanding of sustainable design principles and a keen eye for functionality and aesthetics. A collaborative team player with clear communication and problem-solving skills, I am eager to begin my career as a Junior Architect, learning from experienced professionals and contributing thoughtful, functional and impactful architectural solutions.</p>
      <div class="facts">
        <div><span class="label">Degree</span><strong>B.Arch, 2025</strong></div>
        <div><span class="label">Certification</span><strong>Advanced BIM</strong></div>
        <div><span class="label">Projects</span><strong>6 shown</strong></div>
      </div>
    </div>
  </div>
</section>

<!-- SKILLS -->
<section id="skills">
  <div class="wrap">
    <div class="reveal">
      <div class="sec-head"><span class="num">02</span><span class="label">Software &amp; skills</span></div>
      <h2>A complete BIM toolkit.</h2>
    </div>
    <div class="skills">
      <div class="skill-card reveal"><span class="label">Model</span><h3>Design &amp; Modeling</h3>
        <div class="chips"><span class="chip">Revit</span><span class="chip">AutoCAD</span><span class="chip">SketchUp</span><span class="chip">Rhino</span></div></div>
      <div class="skill-card reveal"><span class="label">Coordinate</span><h3>BIM Coordination</h3>
        <div class="chips"><span class="chip">Navisworks</span><span class="chip">Autodesk Construction Cloud</span><span class="chip">BIMTrack</span></div></div>
      <div class="skill-card reveal"><span class="label">Visualise</span><h3>Rendering</h3>
        <div class="chips"><span class="chip">Enscape</span><span class="chip">Walkthroughs</span><span class="chip">Presentation boards</span></div></div>
      <div class="skill-card reveal"><span class="label">Compute</span><h3>Analysis &amp; Automation</h3>
        <div class="chips"><span class="chip">Dynamo</span><span class="chip">Robot Structural Analysis</span><span class="chip">MS Office</span></div></div>
    </div>
  </div>
</section>

<!-- EXPERIENCE & EDUCATION -->
<section id="experience">
  <div class="wrap">
    <div class="reveal">
      <div class="sec-head"><span class="num">03</span><span class="label">Experience &amp; education</span></div>
      <h2>Where I've learned.</h2>
    </div>
    <div class="tl-grid">
      <div class="reveal">
        <span class="label">Experience</span><br><br>
        <div class="tl-item"><span class="when">[Month Year] – [Month Year]</span><h3>BIM Intern · TechnoStruct LLC</h3>
          <p>Revit modeling and sheet documentation for residential row housing; clash detection and coordination reports in Navisworks.</p></div>
      </div>
      <div class="reveal">
        <span class="label">Education</span><br><br>
        <div class="tl-item"><span class="when">2026</span><h3>Certification in Advanced BIM</h3><p>TechnoStruct Academy</p></div>
        <div class="tl-item"><span class="when">2025</span><h3>Bachelor of Architecture</h3><p>Priyadarshini Institute of Architecture and Design Studies, Nagpur</p></div>
        <div class="tl-item"><span class="when">2020</span><h3>Higher Secondary</h3><p>Yashoda Public School and Junior College, Nagpur</p></div>
        <div class="tl-item"><span class="when">2017</span><h3>Secondary School</h3><p>The Central County School, Nagpur</p></div>
      </div>
    </div>
  </div>
</section>

<!-- PROJECTS -->
<section id="projects">
  <div class="wrap">
    <div class="reveal">
      <div class="sec-head"><span class="num">04</span><span class="label">Selected projects</span></div>
      <h2>Selected work.</h2>
    </div>
    <div class="filters reveal">
      <button class="active" data-f="all">All</button>
      <button data-f="revit">Revit</button>
      <button data-f="navisworks">Navisworks</button>
      <button data-f="enscape">Enscape</button>
      <button data-f="rhino">Rhino</button>
    </div>
    <div class="projects" id="grid"></div>
  </div>
</section>

<!-- WORKFLOW -->
<section id="workflow">
  <div class="wrap">
    <div class="reveal">
      <div class="sec-head"><span class="num">05</span><span class="label">How I work</span></div>
      <h2>From model to site-ready.</h2>
    </div>
    <div class="flow reveal">
      <div class="step"><div class="n">01</div><h3>Model</h3><p>Build accurate architectural models in Revit with clean families, levels and views.</p></div>
      <div class="step"><div class="n">02</div><h3>Coordinate</h3><p>Federate disciplines in Navisworks, run clash tests and report issues for resolution.</p></div>
      <div class="step"><div class="n">03</div><h3>Visualise</h3><p>Communicate design intent with Enscape renders and walkthroughs.</p></div>
      <div class="step"><div class="n">04</div><h3>Document</h3><p>Issue construction sheets: plans, sections, elevations, schedules and legends.</p></div>
    </div>
  </div>
</section>

<!-- CONTACT -->
<section class="contact" id="contact">
  <div class="wrap contact-grid">
    <div class="reveal">
      <div class="sec-head"><span class="num">06</span><span class="label">Contact</span></div>
      <h2>Let's build something well-coordinated.</h2>
      <p style="font-size:17px;max-width:440px">Open to Junior Architect and BIM Modeler roles. I'd be glad to walk you through any project in detail.</p>
    </div>
    <div class="c-list reveal">
      <a href="mailto:kherdevishakha5@gmail.com"><span class="label">Email</span>kherdevishakha5@gmail.com</a>
      <a href="tel:+918669662401"><span class="label">Phone</span>+91 86696 62401</a>
      <a href="https://www.linkedin.com/in/vishakha-kherde-b1a7172a5/" target="_blank" rel="noopener"><span class="label">LinkedIn</span>vishakha-kherde ↗</a>
      <span><span class="label">Location</span>Nagpur, India</span>
    </div>
  </div>
</section>

<footer><div class="wrap"><span>© 2026 Vishakha Kherde</span><span>Architect &amp; BIM Professional</span></div></footer>

<!-- PROJECT MODAL -->
<div class="modal" id="modal" onclick="if(event.target===this)closeModal()">
  <div class="modal-box">
    <button class="modal-close" onclick="closeModal()" aria-label="Close">×</button>
    <div id="modal-body"></div>
  </div>
</div>

<script>
const projects = [
  { id:'shop', tag:'revit', title:'Shop Design', type:'Commercial · Single storey', tools:'Revit',
    role:'Modeling & documentation', lod:'LOD 300', deliver:'Plans, 4 elevations, schedule',
    desc:'A compact gable-roofed retail unit with a front balcony. Delivered as a full sheet set: ground floor zoning, ground floor plan, door legend and schedule, and all four elevations, with rendered 3D views to communicate massing and material.',
    imgs:['images/shop-1.jpg','images/shop-sheet.jpg'] },
  { id:'cafe', tag:'revit', title:'Café', type:'Hospitality · Deck seating', tools:'Revit',
    role:'Modeling & documentation', lod:'LOD 300', deliver:'Plan, 2 sections, 3D, renders',
    desc:'A hip-roofed café wrapped by a timber deck with outdoor seating. The plan organises kitchen, washrooms and counter along the rear so the dining area opens to the deck. Sections establish levels and roof pitch.',
    imgs:['images/cafe-1.jpg','images/cafe-sheet.jpg'] },
  { id:'row', tag:'revit', title:'Row Housing', type:'Residential · G+1 · Internship', tools:'Revit',
    role:'BIM Intern', lod:'LOD 300', deliver:'Sheets A101–A103, renders',
    desc:'A linear two-storey residential block with an arcaded colonnade. Produced level 1 & 2 floor plans, building elevations and detailed unit plans with interior elevations, followed by exterior and corridor renders.',
    imgs:['images/rowhouse-1.jpg','images/rowhouse-sheet.jpg'] },
  { id:'coord', tag:'navisworks', title:'BIM Coordination', type:'Multi-storey · MEP + Structure', tools:'Navisworks',
    role:'Clash detection', lod:'Federated model', deliver:'Clash tests & reports',
    desc:'Federated architectural, structural and MEP models to run clash tests between services and structure. Identified pipe–beam and pipe–pipe conflicts, grouped them by level, and prepared coordination reports with saved viewpoints for design resolution.',
    imgs:['images/coord-1.jpg','images/coord-2.jpg'] },
  { id:'lobby', tag:'enscape', title:'Office Lobby & Reception', type:'Commercial interior', tools:'Revit + Enscape',
    role:'Interior visualization', lod:'Presentation', deliver:'Renders & walkthrough',
    desc:'Real-time visualization of a stilt-parking entrance, lift lobby, staircase and reception. The palette of black marble, walnut slats, textured stone and brass lighting creates a warm, premium arrival sequence.',
    imgs:['images/hero-lobby.jpg','images/lobby-1.jpg','images/lobby-2.jpg'] },
  { id:'rhino', tag:'rhino', title:'Parametric Forms', type:'Canopy · Façade · Roof', tools:'Rhino',
    role:'Form exploration', lod:'Concept', deliver:'3D models',
    desc:'Free-form explorations: a gridded shell canopy, a perforated wave screen for a hospital façade, and an undulating roof pavilion, used to test structure, rhythm and light before detailed design.',
    imgs:['images/rhino-canopy.jpg','images/rhino-facade.jpg','images/rhino-wave.jpg'] }
];

const ph = (src, label) =>
  `<div class="ph" data-label="${label}"><img src="${src}" alt="${label}" loading="lazy" onerror="this.classList.add('broken')"></div>`;

document.getElementById('grid').innerHTML = projects.map((p,i) => `
  <article class="project reveal" data-tag="${p.tag}" onclick="openModal('${p.id}')">
    ${ph(p.imgs[0], p.title)}
    <div class="info">
      <div><h3>${p.title}</h3><p>${p.type}</p></div>
      <span class="label">${String(i+1).padStart(2,'0')} · ${p.tools}</span>
    </div>
  </article>`).join('');

document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.filters button').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  document.querySelectorAll('.project').forEach(card =>
    card.classList.toggle('hide', b.dataset.f !== 'all' && card.dataset.tag !== b.dataset.f));
});

function openModal(id){
  const p = projects.find(x => x.id === id);
  document.getElementById('modal-body').innerHTML = `
    <span class="label">${p.type}</span>
    <h2 style="margin-top:8px">${p.title}</h2>
    <p style="font-size:17px">${p.desc}</p>
    <div class="spec">
      <div><span class="label">Tools</span><strong>${p.tools}</strong></div>
      <div><span class="label">Role</span><strong>${p.role}</strong></div>
      <div><span class="label">Level</span><strong>${p.lod}</strong></div>
      <div><span class="label">Deliverables</span><strong>${p.deliver}</strong></div>
    </div>
    <div class="gallery">${p.imgs.map(s => ph(s, p.title)).join('')}</div>`;
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

document.querySelectorAll('.ph img').forEach(img => img.addEventListener('error', () => img.classList.add('broken')));

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold:.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
document.querySelectorAll('.links a').forEach(a => a.onclick = () => document.querySelector('.links').classList.remove('open'));
</script>
</body>
</html>
```

---

## Part 5: Before-Launch Checklist

- [ ] Replace `[Month Year] – [Month Year]` with your real internship dates.
- [ ] Add "Organization 2" only if it is real; otherwise leave it out (already removed above).
- [ ] Confirm every software listed is one you can discuss in an interview (Robot, Dynamo, BIMTrack especially).
- [ ] Fill the Revit title blocks with real project names and remove "Owner / Project Name" before exporting sheet images.
- [ ] Re-export Navisworks views without UI panels, and add numbers to the coordination project, e.g. *"4 clash tests · 120+ clashes identified · tolerance 25 mm"* (use your actual figures).
- [ ] Export Rhino work as clean renders and drop the jewellery ring.
- [ ] Add `cv.pdf` next to `index.html` for the Download CV button.
- [ ] Compress images (squoosh.app) to under 400 KB each.
- [ ] Deploy free: drag the folder onto **netlify.com/drop**, or push to GitHub and enable Pages.
- [ ] Put the site link on your LinkedIn and CV header.
