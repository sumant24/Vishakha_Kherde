export const PROFILE = {
  monogram: 'VK',
  name: 'Vishakha Kherde',
  role: 'Architect & BIM Professional',
  shortRole: 'Architect & BIM',
  location: 'Nagpur, India',
  status: 'Open to work',
  year: '2026',
  headlinePrefix: 'Designing in detail.',
  headlineAccent: 'Coordinating',
  headlineSuffix: 'in BIM.',
  lead: "I'm Vishakha Kherde, an Architecture graduate and BIM professional turning design intent into coordinated, buildable models.",
  email: 'kherdevishakha5@gmail.com',
  phone: '+91 86696 62401',
  phoneHref: 'tel:+918669662401',
  linkedinUrl: 'https://www.linkedin.com/in/vishakha-kherde-b1a7172a5/',
  linkedinLabel: 'vishakha-kherde',
  portrait: '/images/profile.jpg',
  heroImage: '/images/hero-lobby.jpg',
  heroCaption: 'Featured · Office Lobby & Reception',
  heroTool: 'Revit + Enscape',
  aboutTitle: 'Architecture, built on information.',
  aboutParagraphs: [
    'Passionate and detail-oriented Architecture graduate with a strong foundation in architectural design, planning, drafting and visualization. Proficient in AutoCAD, SketchUp, Revit and the wider BIM workflow, including coordination in Navisworks and real-time rendering in Enscape. Skilled in preparing technical drawings, developing creative design solutions and producing presentation-quality architectural documentation.',
    'I bring a strong understanding of sustainable design principles and a keen eye for functionality and aesthetics. A collaborative team player with clear communication and problem-solving skills, I am eager to begin my career as a Junior Architect, learning from experienced professionals and contributing thoughtful, functional and impactful architectural solutions.',
  ],
  quickFacts: [
    { label: 'Degree', value: 'B.Arch, 2025' },
    { label: 'Certification', value: 'Advanced BIM' },
    { label: 'Portfolio', value: '6 Projects' },
  ],
};

export const SKILL_GROUPS = [
  {
    code: '01 · MODEL',
    category: 'Model',
    title: 'Design & Modeling',
    desc: 'Parametric architectural modeling, precision CAD drafting, and early massing studies.',
    tools: ['Revit', 'AutoCAD', 'SketchUp', 'Rhino 3D'],
  },
  {
    code: '02 · COORDINATE',
    category: 'Coordinate',
    title: 'BIM Coordination',
    desc: 'Federating multi-disciplinary models, running clash tests, and managing issue resolution.',
    tools: ['Navisworks', 'Autodesk Construction Cloud', 'BIMTrack'],
  },
  {
    code: '03 · VISUALISE',
    category: 'Visualise',
    title: 'Rendering & Media',
    desc: 'Real-time lighting, material studies, walkthroughs, and client-ready presentation boards.',
    tools: ['Enscape', 'Walkthroughs', 'Presentation Boards'],
  },
  {
    code: '04 · COMPUTE',
    category: 'Compute',
    title: 'Analysis & Automation',
    desc: 'Computational scripting, structural coordination fundamentals, and technical documentation.',
    tools: ['Dynamo', 'Robot Structural Analysis', 'MS Office'],
  },
];

export const EXPERIENCE = [
  {
    when: '2025 – 2026',
    title: 'BIM Intern',
    org: 'TechnoStruct LLC',
    desc: 'Revit modeling and construction sheet documentation (A101–A103) for residential row housing; multi-disciplinary clash detection and saved-viewpoint coordination reports in Navisworks.',
    tags: ['Revit LOD 300', 'Navisworks', 'Sheet Sets'],
  },
];

export const EDUCATION = [
  {
    when: '2026',
    title: 'Certification in Advanced BIM',
    org: 'TechnoStruct Academy',
    desc: 'End-to-end BIM pipeline training spanning Revit documentation, Navisworks clash management, ACC, Dynamo, and Enscape visualization.',
  },
  {
    when: '2025',
    title: 'Bachelor of Architecture (B.Arch)',
    org: 'Priyadarshini Institute of Architecture and Design Studies, Nagpur',
    desc: 'Five-year professional architectural degree focused on design studios, building construction, sustainable systems, and technical drafting.',
  },
  {
    when: '2020',
    title: 'Higher Secondary Certificate',
    org: 'Yashoda Public School and Junior College, Nagpur',
  },
  {
    when: '2017',
    title: 'Secondary School Certificate',
    org: 'The Central County School, Nagpur',
  },
];

export const PROJECTS = [
  {
    id: 'shop',
    number: '01',
    sheetCode: 'A101',
    tag: 'revit',
    filterLabel: 'Revit',
    title: 'Shop Design',
    type: 'Commercial · Single storey',
    tools: 'Revit',
    role: 'Modeling & Documentation',
    lod: 'LOD 300',
    deliverables: 'Plans, 4 Elevations, Door Schedule',
    summary:
      'Compact gable-roofed retail unit documented as a complete A101 construction sheet with zoning, elevations, and door schedules.',
    description:
      'A compact gable-roofed retail unit featuring a welcoming front veranda and balcony. Delivered as a complete construction documentation sheet set: color-coded ground floor zoning with room legend, fully dimensioned ground floor plan, 1:25 door legend, structured door schedule (D1–D5), and all four orthographic elevations paired with 3D exterior renders.',
    highlights: [
      'Color-coded Room Legend & Ground Floor Zoning diagram',
      'Door Legend (1:25) & scheduled Door Table covering Marks D1–D5',
      'Four orthographic elevations (East, West, South, North) at 3600 mm datum',
      'Exterior 3D massing renders illustrating gable geometry and finishes',
    ],
    images: [
      {
        src: '/images/shop-1.jpg',
        label: 'Exterior 3D · Front Porch & Gable Massing',
        isSheet: false,
      },
      {
        src: '/images/shop-sheet.jpg',
        label: 'Sheet A101 · Zoning, Floor Plan, Door Schedule & Elevations',
        isSheet: true,
      },
      {
        src: '/images/shop-2.jpg',
        label: 'Exterior 3D · Rear & Side Elevation Study',
        isSheet: false,
      },
    ],
  },
  {
    id: 'cafe',
    number: '02',
    sheetCode: 'A101',
    tag: 'revit',
    filterLabel: 'Revit',
    title: 'Café & Timber Deck',
    type: 'Hospitality · Deck seating',
    tools: 'Revit',
    role: 'Modeling & Documentation',
    lod: 'LOD 300',
    deliverables: 'Floor Plan, 2 Sections, 3D, Renders',
    summary:
      'Hip-roofed hospitality pavilion organized around an indoor service core and a wrap-around outdoor timber seating deck.',
    description:
      'A hip-roofed café wrapped on two sides by an elevated timber patio deck for outdoor dining. The 40\'-0" × 30\'-0" floor plan separates back-of-house services (dish wash, storage, walk-in fridge, kitchen, and restrooms) along the rear so the counter, lounge, and dining zone open cleanly onto the deck. Two cross-sections establish structural levels and roof pitch.',
    highlights: [
      '40\'-0" × 30\'-0" dimensioned floor plan with back-of-house zoning',
      'Longitudinal & cross sections (Section 1 & Section 2) at 10\'-0" datum',
      'Wrap-around outdoor timber patio deck with perimeter railing',
      'Interior bar counter & seating visualization with natural daylighting',
    ],
    images: [
      {
        src: '/images/cafe-2.jpg',
        label: 'Exterior Perspective · Wrap-Around Timber Deck Seating',
        isSheet: false,
      },
      {
        src: '/images/cafe-sheet.jpg',
        label: 'Sheet A101 · Floor Plan, Sections 1 & 2, and 3D View',
        isSheet: true,
      },
      {
        src: '/images/cafe-1.jpg',
        label: 'Front Elevation · Symmetrical Hip Roof & Entrance',
        isSheet: false,
      },
      {
        src: '/images/cafe-3.jpg',
        label: 'Interior Render · Service Counter & Lounge Seating',
        isSheet: false,
      },
    ],
  },
  {
    id: 'row',
    number: '03',
    sheetCode: 'A101–A103',
    tag: 'revit',
    filterLabel: 'Revit',
    title: 'Row Housing',
    type: 'Residential · G+1 · Internship',
    tools: 'Revit',
    role: 'BIM Intern',
    lod: 'LOD 300',
    deliverables: 'Sheets A101–A103, 3D Renders',
    summary:
      'Linear two-storey residential development along 21 structural grids with arcaded colonnade and full working sheet set.',
    description:
      'Developed during the BIM internship at TechnoStruct LLC, this linear G+1 row-housing block spans structural grid axes 1 through 21 and integrates six ground-level work/living bays beneath upper residential units. Produced Level 1 & 2 floor plans (A101), full longitudinal building elevations (A102), and detailed unit plans with interior wall elevations (A103), alongside exterior and colonnade renders.',
    highlights: [
      'Sheet A101: Level 1 & Level 2 plans coordinated across Grid Axes 1–21',
      'Sheet A102: Full building front & rear elevations with 3D block axonometric',
      'Sheet A103: Unit Plan 6 layout (4 Bedrooms, Living, Kitchen, Baths) + 14 interior elevations',
      'Rendered colonnade arcade and upper balcony massing views',
    ],
    images: [
      {
        src: '/images/rowhouse-1.jpg',
        label: 'Exterior Perspective · G+1 Block & Arcaded Colonnade',
        isSheet: false,
      },
      {
        src: '/images/rowhouse-2.jpg',
        label: 'Front Elevation Render · Colonnade Rhythm & Balconies',
        isSheet: false,
      },
      {
        src: '/images/rowhouse-3.jpg',
        label: 'Walkway View · Covered Ground-Level Arcade',
        isSheet: false,
      },
      {
        src: '/images/rowhouse-sheet-a101.jpg',
        label: 'Sheet A101 · Level 1 & 2 Floor Plans (Grids 1–21)',
        isSheet: true,
      },
      {
        src: '/images/rowhouse-sheet-a102.jpg',
        label: 'Sheet A102 · Building Elevations & Overall 3D View',
        isSheet: true,
      },
      {
        src: '/images/rowhouse-sheet-a103.jpg',
        label: 'Sheet A103 · Unit Plan 6 & Interior Elevations',
        isSheet: true,
      },
    ],
  },
  {
    id: 'coord',
    number: '04',
    sheetCode: 'COORD',
    tag: 'navisworks',
    filterLabel: 'Navisworks',
    title: 'BIM Coordination',
    type: 'Multi-storey · MEP + Structure',
    tools: 'Navisworks',
    role: 'Clash Detection & Reporting',
    lod: 'Federated NWC',
    deliverables: 'Clash Matrix & Saved Viewpoints',
    summary:
      'Federated MEP, fire protection, and structural coordination across Levels 1 & 2 with structured discipline clash matrices.',
    description:
      'Federated multi-level NWC models across Electrical (E-L01, E-L02, E-LUG), Plumbing (P-L01, P-L02, P-LUG), Fire Protection (FP-L01, FP-L02), and Mechanical Ductwork (MD) in Autodesk Navisworks. Executed systematic pairwise clash tests across Levels 1 and 2, organized saved viewpoints for every conflict cluster, and documented pipe–pipe, conduit–duct, and service–structure interferences for design resolution.',
    highlights: [
      '6 cross-discipline test sets: PL vs EL, PL vs FP, PL vs MD, EL vs MD, EL vs FP, MD vs FP',
      'Federated level-by-level NWC models (LUG, Level 1, Level 2 · Block 54)',
      'Saved Viewpoints tree categorizing Clashes 1–7 per discipline pair',
      'Color-coded service isolation (cyan HVAC ducts, yellow conduits, white/red piping)',
    ],
    images: [
      {
        src: '/images/coord-2.jpg',
        label: 'Clash Detective · EL vs PL Interference & Saved Viewpoints Tree',
        isSheet: true,
      },
      {
        src: '/images/coord-1.jpg',
        label: 'Federated Model · Overall Multi-Storey MEP & Structure Cutaway',
        isSheet: false,
      },
      {
        src: '/images/coord-3.jpg',
        label: 'Clash 5 (EL vs PL) · Conduit, Duct & Piping Crossover',
        isSheet: false,
      },
      {
        src: '/images/coord-4.jpg',
        label: 'Clash 3 (PL vs FP) · Plumbing & Fire Protection Pipe Conflict',
        isSheet: false,
      },
    ],
  },
  {
    id: 'lobby',
    number: '05',
    sheetCode: 'INT-01',
    tag: 'enscape',
    filterLabel: 'Enscape',
    title: 'Office Lobby & Reception',
    type: 'Commercial Interior',
    tools: 'Revit + Enscape',
    role: 'Interior Visualization',
    lod: 'Presentation',
    deliverables: '4 High-Res Renders & Sequence',
    summary:
      'Commercial office arrival sequence from stilt parking to lift lobby, stair core, and reception in black marble and walnut.',
    description:
      'Real-time architectural visualization of a commercial office ground-floor arrival sequence modeled in Revit and rendered in Enscape. Spanning the stilt-parking glass vestibule, elevator lobby, feature staircase with indoor planter, and main reception desk, the material palette pairs gold-veined black marble with vertical walnut slats, bush-hammered stone columns, and warm linear brass lighting.',
    highlights: [
      'Complete spatial arrival sequence: Stilt Parking → Vestibule → Lift Lobby → Reception',
      'Cohesive material palette: veined black marble, fluted walnut, textured stone & brass',
      'Custom directory wall typography and integrated indirect LED cove lighting',
      'Real-time reflection, artificial lighting, and glass transparency calibration in Enscape',
    ],
    images: [
      {
        src: '/images/hero-lobby.jpg',
        label: 'Reception Lounge · Marble Feature Wall & Concierge Desk',
        isSheet: false,
      },
      {
        src: '/images/lobby-2.jpg',
        label: 'Lift Lobby · Gold-Veined Black Marble & Walnut Framing',
        isSheet: false,
      },
      {
        src: '/images/lobby-3.jpg',
        label: 'Stair Core · Marble Treads, Walnut Panelling & Indoor Planter',
        isSheet: false,
      },
      {
        src: '/images/lobby-1.jpg',
        label: 'Stilt Parking Entrance · Glass Vestibule & Directory Sightline',
        isSheet: false,
      },
    ],
  },
  {
    id: 'rhino',
    number: '06',
    sheetCode: 'FORM',
    tag: 'rhino',
    filterLabel: 'Rhino',
    title: 'Parametric Forms',
    type: 'Canopy · Façade · Wave Roof',
    tools: 'Rhino 3D',
    role: 'Computational Form Study',
    lod: 'Concept Massing',
    deliverables: '3 Parametric Surface Studies',
    summary:
      'Free-form NURBS and panelized surface explorations testing canopy rationalization, hospital façade screens, and wave roofs.',
    description:
      'Exploratory 3D surface and tectonic form studies created in Rhino 3D to evaluate complex geometry before BIM rationalization. Includes a triangulated/quad-panelized shell canopy with aperture relief, a perforated wave-patterned hospital façade screen (NSE Hospital), and an undulating continuous wave-roof pavilion set on a stepped plinth.',
    highlights: [
      'Gridded Shell Canopy: UV surface subdivision from planar grid to double-curved vault',
      'Hospital Façade Screen: Perforated parametric wave pattern over glazed curtain base',
      'Wave Roof Pavilion: Continuous NURBS roof shell over stepped monolithic plinth',
      'Geometry prepared for downstream rationalization and structural framing studies',
    ],
    images: [
      {
        src: '/images/rhino-canopy.jpg',
        label: 'Study 01 · Gridded Shell Canopy Panelization',
        isSheet: false,
      },
      {
        src: '/images/rhino-facade.jpg',
        label: 'Study 02 · Perforated Wave Façade (Hospital Elevation)',
        isSheet: false,
      },
      {
        src: '/images/rhino-wave.jpg',
        label: 'Study 03 · Undulating Wave Roof Pavilion',
        isSheet: false,
      },
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Model',
    subtitle: 'Design Authoring',
    tools: ['Revit', 'AutoCAD', 'Rhino 3D'],
    desc: 'Build clean, data-rich architectural models in Revit with disciplined datum levels, grid axes, parametric families, and LOD 300 geometry.',
    deliverable: 'Structured RVT & conceptual massing models',
  },
  {
    num: '02',
    title: 'Coordinate',
    subtitle: 'Clash Management',
    tools: ['Navisworks', 'ACC', 'BIMTrack'],
    desc: 'Federate architectural, structural, and MEP NWC models, run pairwise clash tests across levels, and organize saved viewpoints for resolution.',
    deliverable: 'Federated NWD & clash test matrices',
  },
  {
    num: '03',
    title: 'Visualise',
    subtitle: 'Real-Time Review',
    tools: ['Enscape', 'SketchUp'],
    desc: 'Translate BIM geometry into believable lighting, materiality, and spatial arrival sequences using real-time renders and client walkthroughs.',
    deliverable: 'Presentation stills & walkthrough views',
  },
  {
    num: '04',
    title: 'Document',
    subtitle: 'Construction Sheets',
    tools: ['Revit Sheets', 'Schedules'],
    desc: 'Issue coordinated drawing sets with floor plans, sections, orthographic elevations, door legends, room schedules, and clean title blocks.',
    deliverable: 'A101–A103 construction document sets',
  },
];

