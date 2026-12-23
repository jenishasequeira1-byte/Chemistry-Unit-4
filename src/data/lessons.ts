import type { Lesson, ModuleMeta, PdfSource } from '../types/curriculum';

export const MODULES: ModuleMeta[] = [
  {
    id: 'nanomaterials',
    number: '01',
    title: 'Nanomaterials',
    shortTitle: 'Nanomaterials',
    description: 'Scale effects, 0D–3D classification, surface energy, quantum confinement, SPR optical shifts, superparamagnetism, and applications.',
    accentHex: '#047857',
    accentTextClass: 'text-emerald-800',
    accentBgSoftClass: 'bg-emerald-50',
    accentBorderClass: 'border-emerald-200',
    pdfPath: '/assets/aistudio/chem_u4_p1_2f8fb122.pdf',
    pdfPages: 7,
  },
  {
    id: 'polymers',
    number: '02',
    title: 'Polymers',
    shortTitle: 'Polymers',
    description: 'Polymerization, Tg/Tm transitions, structure-property factors, engineering polymers, conducting polymers, MW/PDI math, and OLEDs.',
    accentHex: '#1D4ED8',
    accentTextClass: 'text-blue-800',
    accentBgSoftClass: 'bg-blue-50',
    accentBorderClass: 'border-blue-200',
    pdfPath: '/assets/aistudio/chem_u4_p2_b837f76d.pdf',
    pdfPages: 23,
  },
  {
    id: 'green-chemistry',
    number: '03',
    title: 'Green Chemistry',
    shortTitle: 'Green Chemistry',
    description: 'Sustainability focus areas, all 12 principles of green chemistry, atom economy calculations, green solvents, and safer synthesis.',
    accentHex: '#15803D',
    accentTextClass: 'text-green-800',
    accentBgSoftClass: 'bg-green-50',
    accentBorderClass: 'border-green-200',
    pdfPath: '/assets/aistudio/chem_u4_p3_2625b1ec.pdf',
    pdfPages: 2,
  },
];

export const PDF_SOURCES: PdfSource[] = [
  {
    id: 'nanomaterials',
    title: 'Nanomaterials Notes',
    subtitle: 'Part 1 · Original handwritten PDF',
    path: '/assets/aistudio/chem_u4_p1_2f8fb122.pdf',
    pageCount: 7,
    pagesLabel: '7 pages',
  },
  {
    id: 'polymers',
    title: 'Polymers & OLEDs Notes',
    subtitle: 'Part 2 · Original handwritten PDF',
    path: '/assets/aistudio/chem_u4_p2_b837f76d.pdf',
    pageCount: 23,
    pagesLabel: '23 pages',
  },
  {
    id: 'green-chemistry',
    title: 'Green Chemistry Notes',
    subtitle: 'Part 3 · Original handwritten PDF',
    path: '/assets/aistudio/chem_u4_p3_2625b1ec.pdf',
    pageCount: 2,
    pagesLabel: '2 pages',
  },
];

export const LESSONS: Lesson[] = [
  // ===================== NANOMATERIALS (5 lessons) =====================
  {
    id: 'nano-fundamentals',
    moduleId: 'nanomaterials',
    order: 1,
    title: 'Scale & 0D–3D Classification',
    pdfPageRef: 'Part 1 · p. 2',
    summary: 'Nanomaterials sit between bulk matter and individual atoms, showing distinct color, reactivity, and melting behavior.',
    keyTakeaways: [
      '1 nm = 10⁻⁹ m ≈ 10 hydrogen atoms or 5 silicon atoms aligned in a row.',
      'Bulk properties persist down to the micrometer (µm) range; quantum effects emerge near atomic dimensions.',
      'Classification counts how many dimensions are outside the nanometer range (0D = none, 3D = all three).',
    ],
    blocks: [
      {
        type: 'formula',
        label: 'Nanometer Scale Reference',
        equation: '1 nm = 10⁻⁹ m ≈ 10 H atoms = 5 Si atoms in a line',
        note: 'Nanomaterial dimensions lie between bulk solids and individual atoms or molecules.',
      },
      {
        type: 'heading',
        text: 'Bulk vs. Nanomaterial Property Contrasts',
      },
      {
        type: 'table',
        headers: ['Material / Property', 'Bulk State', 'Nanoscale State'],
        rows: [
          ['Gold (Au)', 'Yellow metallic solid', 'Red colloidal nanoparticles'],
          ['Aluminium (Al)', 'Stable, passive metal', 'Combustible (used as rocket fuel)'],
          ['Melting point (any material)', 'Higher, constant bulk value', 'Significantly lower at nanoscale'],
        ],
      },
      {
        type: 'heading',
        text: 'Dimensional Classification (0D to 3D)',
      },
      {
        type: 'prose',
        text: 'Nanomaterials are categorized by how many spatial dimensions extend outside the nanometer range (roughly 1–100 nm).',
      },
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: '0D Nanomaterials',
            detail: 'All dimensions within the nanorange — zero dimensions allowed outside.',
            sub: 'Examples: Quantum dots, nanoclusters',
          },
          {
            title: '1D Nanomaterials',
            detail: 'One dimension extends outside the nanorange (two remain nanoscale).',
            sub: 'Examples: Nanotubes, nanowires',
          },
          {
            title: '2D Nanomaterials',
            detail: 'Two dimensions extend outside the nanorange (sheet thickness is nanoscale).',
            sub: 'Examples: Nanofilms, nanocoatings',
          },
          {
            title: '3D Nanomaterials',
            detail: 'All three dimensions extend outside the nanorange while built from nanoscale units.',
            sub: 'Examples: Dispersions of nanoparticles, bundles of nanowires',
          },
        ],
      },
    ],
    quickCheck: {
      question: 'A material with two dimensions outside the nanometer range and one nanoscale thickness (such as a nanofilm) is classified as:',
      options: ['0D nanomaterial', '1D nanomaterial', '2D nanomaterial', '3D nanomaterial'],
      correctIndex: 2,
      explanation: 'Classification follows the number of dimensions outside the nanorange: 2D materials (nanofilms, nanocoatings) have 2 dimensions outside and 1 inside.',
    },
  },
  {
    id: 'nano-why-different',
    moduleId: 'nanomaterials',
    order: 2,
    title: 'Why Nano Properties Differ from Bulk',
    pdfPageRef: 'Part 1 · p. 3',
    summary: 'Four physical mechanisms transform material behavior at the nanoscale: surface atom fraction, surface energy, quantum confinement, and fewer defects.',
    keyTakeaways: [
      'Subdividing a cube drastically increases surface area without changing total volume.',
      'Surface atoms experience weaker inward bonding, giving high surface energy and reactivity.',
      'As particle size decreases, electronic energy bands break into discrete levels and the band gap widens.',
    ],
    blocks: [
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: '1. Large Fraction of Surface Atoms',
            detail: 'Properties are dictated by surface atoms rather than interior bulk atoms as the surface-to-volume ratio rises sharply.',
            sub: 'Example: Pt sheet vs. high-surface Pt powder',
          },
          {
            title: '2. Large Surface Energy',
            detail: 'Surface atoms are held by less inward force than bulk atoms, producing much higher surface activity.',
            sub: 'Example: Nano Al becomes violently reactive',
          },
          {
            title: '3. Spatial / Quantum Confinement',
            detail: 'Restricting electron motion within tiny dimensions shifts continuous energy bands to discrete levels with larger gaps.',
            sub: '1 mole = 10²³ atoms · Nanomaterial = 10–1,000 atoms',
          },
          {
            title: '4. Reduced Imperfections',
            detail: 'Bulk metal lattices accumulate dislocations and kinks; small nanoscale lattices contain far fewer imperfections.',
            sub: 'Directly boosts mechanical strength',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Carrier Freedom by Confinement Dimension',
      },
      {
        type: 'table',
        headers: ['Type', 'Free Charge Carrier Motion', 'Key Note'],
        rows: [
          ['3D (Bulk)', 'Free in all 3 directions', 'Continuous valence & conduction bands'],
          ['2D (Quantum well)', 'Free in a 2D plane', 'First observed in semiconductors'],
          ['1D (Nanowire)', 'Free along the length of the wire', 'Confined across two axes'],
          ['0D (Quantum dot)', 'Confined in all 3 directions', 'Most discrete, molecule-like HOMO–LUMO levels'],
        ],
      },
      {
        type: 'lab-link',
        labId: 'spr-bandgap',
        title: 'Open Nanoscale Confinement & Gold SPR Lab',
        description: 'Subdivide a 1 m cube in real time and slide particle diameter from 100 nm down to 2 nm to observe band gap widening and surface-area explosion.',
      },
    ],
    quickCheck: {
      question: 'Roughly how many atoms typically make up a nanomaterial particle compared to 1 mole (10²³ atoms)?',
      options: ['1–5 atoms', '10–1,000 atoms', '10⁶–10⁸ atoms', '10¹⁵–10¹⁸ atoms'],
      correctIndex: 1,
      explanation: 'Nanomaterials contain roughly 10–1,000 atoms, placing them right between isolated molecules and macroscopic bulk crystals.',
    },
  },
  {
    id: 'nano-surface-electrical',
    moduleId: 'nanomaterials',
    order: 3,
    title: 'Surface Area & Electrical Properties',
    pdfPageRef: 'Part 1 · p. 4',
    summary: 'Size tuning unlocks catalytic activity in normally inert metals while lowering electrical conductivity via confinement and inelastic scattering.',
    keyTakeaways: [
      'Bulk properties change only with structure and composition; nanomaterials also change purely with size.',
      'Chemical reactivity is proportional to surface energy; nano gold is an effective catalyst whereas bulk gold is not.',
      'Bulk electrical conductivity > nanomaterial conductivity because of widened band gaps and inelastic surface scattering.',
    ],
    blocks: [
      {
        type: 'heading',
        text: 'Surface-Area-Dependent Properties',
      },
      {
        type: 'bullets',
        items: [
          'Surface area rises steeply on moving from bulk scale to nanoscale, leaving a large proportion of atoms exposed at the surface.',
          'Catalytic activity and gas adsorption depend directly on exposed surface area.',
          'Classic contrast: Bulk gold as a catalyst (No) vs. Nano gold as a catalyst (Yes).',
          'Chemical Reactivity ∝ Surface Energy.',
        ],
      },
      {
        type: 'heading',
        text: 'Electrical Conductivity: Bulk > Nanomaterials',
      },
      {
        type: 'prose',
        text: 'Two separate mechanisms reduce electrical conductivity when materials shrink to the nanoscale:',
      },
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: 'Effect of Spatial Confinement',
            detail: 'Continuous energy bands in bulk become discrete bands with a larger band gap. A material that conducts as bulk may behave as a semiconductor or insulator at the nanoscale.',
          },
          {
            title: 'Effect of Surface Scattering',
            detail: 'When particle size is smaller than the electron mean free path, electrons collide with surfaces. Elastic scattering leaves conductivity unchanged, whereas inelastic scattering causes electrons to lose velocity and lowers conductivity.',
          },
        ],
      },
      {
        type: 'formula',
        label: 'Conductivity & Scattering Relation',
        equation: 'Electrical Conductivity ∝ 1 / (Surface Scattering)',
      },
    ],
    quickCheck: {
      question: 'Which type of surface scattering causes electrons to lose velocity and decreases electrical conductivity?',
      options: ['Elastic scattering', 'Inelastic scattering', 'Resonant scattering', 'Specular reflection'],
      correctIndex: 1,
      explanation: 'Elastic scattering conserves kinetic energy and has no effect on conductivity. Inelastic scattering robs electrons of velocity, lowering conductivity.',
    },
  },
  {
    id: 'nano-optical',
    moduleId: 'nanomaterials',
    order: 4,
    title: 'Optical Properties & Blue Shift',
    pdfPageRef: 'Part 1 · p. 5',
    summary: 'Nanoparticle color arises from Surface Plasmon Resonance (SPR) in metals and quantum band-gap blue shifts as size shrinks.',
    keyTakeaways: [
      'Plasmons are collective oscillations of polarized surface electrons around positive metal lattice sites.',
      'Plasmon resonance frequency depends on particle size, shape, and the nature of the metal.',
      'As particle size decreases, energy gap increases and absorbed wavelength shifts to shorter values (blue shift).',
    ],
    blocks: [
      {
        type: 'heading',
        text: 'Surface Plasmon Resonance (SPR)',
      },
      {
        type: 'bullets',
        items: [
          'Metals consist of positive lattice points surrounded by a sea of free electrons.',
          'When electromagnetic radiation strikes a metallic nanoparticle, surface electrons are polarized and oscillate collectively at a characteristic frequency — these oscillations are called plasmons.',
          'When the plasmon frequency matches the frequency of incoming light, resonance occurs, that wavelength is absorbed, and the material displays its complementary color.',
        ],
      },
      {
        type: 'grid',
        columns: 3,
        items: [
          { title: 'Factor 1: Size', detail: 'Changes confinement and oscillation wavelength.' },
          { title: 'Factor 2: Shape', detail: 'Spheres, rods, and plates resonate at distinct frequencies.' },
          { title: 'Factor 3: Metal Type', detail: 'Different electron densities alter resonance energy.' },
        ],
      },
      {
        type: 'heading',
        text: 'Energy Gap Widening & Blue Shift',
      },
      {
        type: 'formula',
        label: 'Size–Gap–Wavelength Trend',
        equation: 'Particle size ↓  ⇒  Energy gap (ΔE) ↑  ⇒  λ absorbed ↓ (Blue Shift)',
      },
      {
        type: 'table',
        headers: ['Colloidal Gold Sphere Size', 'Peak Absorption Wavelength (λ)', 'Visual Shift'],
        rows: [
          ['> 50 nm', '575 nm', 'Longer wavelength (red-shifted relative to smaller dots)'],
          ['10–20 nm', '524 nm', 'Shifts toward shorter wavelength'],
          ['2–5 nm', '517 nm', 'Shortest wavelength (blue shift)'],
        ],
      },
      {
        type: 'lab-link',
        labId: 'spr-bandgap',
        title: 'Test Gold Nanoparticle SPR interactively',
        description: 'Drag through >50 nm, 10–20 nm, and 2–5 nm regimes to see how wavelength shifts from 575 nm down to 517 nm.',
      },
    ],
    quickCheck: {
      question: 'Which of the following is NOT listed as a factor affecting plasmon frequency?',
      options: ['Size of the nanoparticle', 'Shape of the nanoparticle', 'Nature of the metal', 'External atmospheric pressure'],
      correctIndex: 3,
      explanation: 'Plasmon frequency depends on size, shape, and the nature of the metal.',
    },
  },
  {
    id: 'nano-mech-therm-mag-apps',
    moduleId: 'nanomaterials',
    order: 5,
    title: 'Mechanical, Thermal, Magnetic & Applications',
    pdfPageRef: 'Part 1 · pp. 6–7',
    summary: 'Nanoscale crystals become super-hard, melt at lower temperatures, turn superparamagnetic, and power medicine, energy, and electronics.',
    keyTakeaways: [
      'Strength jumps 1–2 orders of magnitude because dislocations, kinks, and vacancies are far less probable.',
      'Lower melting point results from fewer bonds binding surface atoms; thermal conductivity drops via lattice-vibration scattering.',
      'Ferromagnetic Fe, Co, Ni become superparamagnetic at nanoscale: high saturation magnetization, zero remanence, zero coercivity.',
    ],
    blocks: [
      {
        type: 'heading',
        text: 'Mechanical, Thermal & Magnetic Shifts',
      },
      {
        type: 'grid',
        columns: 3,
        items: [
          {
            title: 'Mechanical Properties',
            detail: '1–2 orders of magnitude stronger than bulk due to fewer dislocations, kinks, and vacancies.',
            sub: 'Cu bulk bends easily; Cu < 50 nm is super-hard (loses malleability & ductility).',
          },
          {
            title: 'Thermal Properties',
            detail: 'Lower melting point & phase transition temp because surface atoms have fewer bonds to break. Scattering of lattice vibrations reduces thermal conductivity.',
            sub: 'Note: your handwriting writes "photon scattering"; in physics these lattice-vibration quanta are technically phonons.',
          },
          {
            title: 'Magnetic Properties',
            detail: 'Fe, Co, Ni switch from ferromagnetic to superparamagnetic due to high surface energy — high susceptibility, zero remanence, zero coercivity.',
            sub: 'Bulk Au & Pt = non-magnetic · Nano Au & Pt = magnetic',
          },
        ],
      },
      {
        type: 'lab-link',
        labId: 'magnetism',
        title: 'Explore Superparamagnetism Hysteresis Curve',
        description: 'Compare Ferromagnetic, Superparamagnetic, and Paramagnetic M–H loops and sweep the magnetic field interactively.',
      },
      {
        type: 'heading',
        text: 'Six Application Domains (Mind Map)',
      },
      {
        type: 'table',
        headers: ['Domain', 'Specific Applications from Notes'],
        rows: [
          ['Medicine', 'Enhanced targeted drug delivery; injectable nanobots as detectors & informers; antibacterial Ag nanoparticles'],
          ['Energy Storage', 'High-surface-area electrodes in fuel cells'],
          ['Catalysis', 'Au & Ag nanoparticles; oxygen reduction reaction (ORR) catalysts for fuel cells & metal-air batteries; CO oxidation catalyst'],
          ['Consumer Electronics', 'Nanophosphors for high resolution in HDTV and white LEDs'],
          ['Environment', 'Elimination of pollution via catalytic converters; water purification using carbon nanotubes'],
          ['Cosmetics', 'ZnO and TiO₂ nanoparticles in sunblocks'],
        ],
      },
    ],
    quickCheck: {
      question: 'Which magnetic characteristic distinguishes a superparamagnetic nanoparticle from a ferromagnetic bulk material?',
      options: ['Lower saturation magnetization than paramagnets', 'Zero remanence and zero coercivity', 'Becomes permanently magnetized once field stops', 'Shows no response to magnetic fields'],
      correctIndex: 1,
      explanation: 'Superparamagnetic curves show high saturation magnetization (above paramagnets) with no hysteresis loop — zero remanence and zero coercivity.',
    },
  },

  // ===================== POLYMERS (8 lessons) =====================
  {
    id: 'poly-basics',
    moduleId: 'polymers',
    order: 1,
    title: 'Monomers, Functionality & DP',
    pdfPageRef: 'Part 2 · pp. 2–3',
    summary: 'Giant macromolecules built from repeating monomers with two or more active binding sites, quantified by degree of polymerization.',
    keyTakeaways: [
      'Polymers adopt linear, branched, or cross-linked chain architectures.',
      'A valid monomer must possess 2 or more bonding sites (double bond or reactive functional groups).',
      'DP = (MW of polymer) / (MW of monomer), giving chain length and molecular weight.',
    ],
    blocks: [
      {
        type: 'prose',
        text: 'A polymer is a giant molecule formed by the repeated joining of simple low-molecular-weight molecules called monomers. Chains can be arranged as linear, branched, or cross-linked networks.',
      },
      {
        type: 'formula',
        label: 'Degree of Polymerization (DP)',
        equation: 'DP = MW of polymer / MW of monomer',
        note: 'Used to determine the length of a polymer chain and estimate polymer molecular weight.',
      },
      {
        type: 'heading',
        text: 'Interactive Exercise: Which Molecules Are Monomers?',
      },
      {
        type: 'prose',
        text: 'Your PDF left most rows of this table blank as a class drill. Click each row to reveal the correct Yes/No answer and bonding explanation.',
      },
      {
        type: 'monomer-exercise',
        rows: [
          {
            molecule: 'Ethylene',
            formula: 'CH₂=CH₂',
            isMonomer: true,
            reason: 'The C=C double bond opens to give 2 bonding sites (bifunctional).',
          },
          {
            molecule: 'Acetic Acid',
            formula: 'CH₃−COOH',
            isMonomer: false,
            reason: 'Only 1 reactive functional group (−COOH); cannot form a continuous chain.',
          },
          {
            molecule: 'Ethane',
            formula: 'CH₃−CH₃',
            isMonomer: false,
            reason: 'Fully saturated hydrocarbon with 0 reactive functional groups or double bonds.',
          },
          {
            molecule: 'Ethylene Glycol',
            formula: 'HO−CH₂−CH₂−OH',
            isMonomer: true,
            reason: 'Contains 2 −OH groups (bifunctional), ideal for condensation polyesters.',
          },
          {
            molecule: 'Adipic Acid',
            formula: 'HOOC−(CH₂)₄−COOH',
            isMonomer: true,
            reason: 'Contains 2 −COOH groups (bifunctional), used with hexamethylenediamine in Nylon 6,6.',
          },
          {
            molecule: 'Amino Acid',
            formula: 'H₂N−CH(R)−COOH',
            isMonomer: true,
            reason: 'Contains 2 different reactive sites: −NH₂ and −COOH (bifunctional).',
          },
          {
            molecule: 'Styrene',
            formula: 'C₆H₅−CH=CH₂',
            isMonomer: true,
            reason: 'Vinyl double bond opens during addition polymerization to form polystyrene.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Functionality Reference Table',
      },
      {
        type: 'table',
        headers: ['Monomer', 'Structure', 'Functionality'],
        rows: [
          ['Ethene', 'CH₂=CH₂', 'Bifunctional (2)'],
          ['Ethylene glycol', 'HO−CH₂−CH₂−OH', 'Bifunctional (2)'],
          ['Glycerol', 'HO−CH₂−CH(OH)−CH₂−OH', 'Trifunctional (3)'],
          ['Amino acid', 'H₂N−CH(R)−COOH', 'Bifunctional (2)'],
        ],
      },
      {
        type: 'note',
        label: 'Exam Note on Page 3 Equation',
        text: 'Your notes write "Peroxide Inhibitor" above the arrow for ethylene → polyethylene. Chemically, organic peroxides act as a free-radical initiator to start chain growth (not an inhibitor, which stops polymerization). Write "Peroxide initiator" on exams.',
      },
    ],
    quickCheck: {
      question: 'Which monomer listed in the notes is trifunctional?',
      options: ['Ethene', 'Ethylene glycol', 'Glycerol', 'Amino acid'],
      correctIndex: 2,
      explanation: 'Glycerol has three −OH functional groups on a 3-carbon backbone, making it trifunctional (capable of cross-linking).',
    },
  },
  {
    id: 'poly-types-tg',
    moduleId: 'polymers',
    order: 2,
    title: 'Addition vs. Condensation & Tg',
    pdfPageRef: 'Part 2 · pp. 4–6',
    summary: 'Master the two polymerization routes, copolymer architectures, key reactions (Nylon 6,6 & Terylene), and the glass transition temperature (Tg).',
    keyTakeaways: [
      'Addition polymerization produces no byproducts and gives MW as an integral multiple of monomer MW.',
      'Condensation polymerization eliminates small molecules (H₂O, NH₃) stepwise via acids/alkalis.',
      'Below Tg a polymer is glassy/brittle; between Tg and Tm it is rubbery/flexible; above Tm it flows as a viscous liquid.',
    ],
    blocks: [
      {
        type: 'heading',
        text: 'Addition vs. Condensation Polymerization',
      },
      {
        type: 'table',
        headers: ['Feature', 'Addition Polymerization', 'Condensation Polymerization'],
        rows: [
          ['Byproduct elimination', 'No elimination of small molecules', 'Elimination of small molecules (H₂O, NH₃, etc.)'],
          ['Initiator / Catalyst', 'Initiators required (free-radical, ionic, coordination)', 'Catalyst required (acid or alkali)'],
          ['Chain structure', 'Linear or branched polymers', 'Linear, branched, or cross-linked polymers'],
          ['Molecular weight', 'Integral multiple of monomer MW', 'NOT an integral multiple of monomer MW'],
          ['Monomer requirement', 'Unsaturated molecules (C=C)', 'At least 2 active functional groups'],
        ],
      },
      {
        type: 'heading',
        text: 'Addition Polymer Families & Copolymers',
      },
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: 'Homopolymers',
            detail: 'Single repeating monomer unit.',
            sub: 'PE, PVC, PTFE (Teflon), Polystyrene (PS)',
          },
          {
            title: 'Copolymers',
            detail: 'Two or more distinct monomers, e.g., Styrene–Butadiene Rubber (SBR).',
            sub: '4 patterns: Alternating · Random · Block · Graft',
          },
        ],
      },
      {
        type: 'reaction',
        title: 'Nylon 6,6 (Polyamide Condensation)',
        reactants: 'n H₂N−(CH₂)₆−NH₂ (Hexamethylenediamine) + n HOOC−(CH₂)₄−COOH (Adipic acid)',
        conditions: 'Condensation',
        products: '−[NH−(CH₂)₆−NH−CO−(CH₂)₄−CO]ₙ− (Amide linkage) + n H₂O',
      },
      {
        type: 'reaction',
        title: 'Terylene (Polyester Condensation)',
        reactants: 'n Terephthalic acid (dicarboxylic acid) + n HO−C₂H₄−OH (Ethane-1,2-diol)',
        conditions: 'Condensation',
        products: '−[O−CO−C₆H₄−CO−O−C₂H₄]ₙ− (Ester linkage) + n H₂O',
      },
      {
        type: 'heading',
        text: 'Glass Transition Temperature (Tg) & Melting Point (Tm)',
      },
      {
        type: 'formula',
        label: 'Thermal State Sequence',
        equation: 'Glassy State (hard, brittle)  —[Tg]→  Rubbery State (soft, flexible)  —[Tm]→  Viscous Liquid',
      },
      {
        type: 'table',
        headers: ['Polymer', 'Tg (°C)', 'Tm (°C)'],
        rows: [
          ['Polyethylene (PE)', '−125', '137'],
          ['Polyisoprene', '−73', '28'],
          ['Polystyrene (PS)', '100', '240'],
          ['Polymethyl methacrylate (PMMA)', '105', '200'],
          ['Polytetrafluoroethylene (PTFE)', '127', '327'],
        ],
      },
      {
        type: 'lab-link',
        labId: 'tg-explorer',
        title: 'Open Polymer Tg / Tm Thermal Explorer',
        description: 'Select any of these 5 syllabus polymers and drag temperature from −150°C to 380°C to watch modulus drop and chain mobility change.',
      },
    ],
    quickCheck: {
      question: 'Which polymer in your syllabus table has the lowest glass transition temperature (Tg = −125 °C)?',
      options: ['Polyisoprene', 'Polyethylene', 'Polystyrene', 'PTFE'],
      correctIndex: 1,
      explanation: 'Polyethylene has Tg = −125 °C and Tm = 137 °C, giving flexible chains even at very cold temperatures.',
    },
  },
  {
    id: 'poly-factors',
    moduleId: 'polymers',
    order: 3,
    title: 'Factors Influencing Polymer Properties',
    pdfPageRef: 'Part 2 · p. 7',
    summary: 'How structure, tacticity, crystallinity, tensile strength, elasticity, thermal plasticity, and chemical resistance govern real-world behavior.',
    keyTakeaways: [
      'Isotactic stereoregularity gives the highest crystallinity, sharp melting point, rigidity, and strength; atactic is the least.',
      'Thermoplastics soften reversibly on heating (weak secondary forces); thermosets harden permanently via covalent cross-links.',
      'Like dissolves like: polar solvents attack polar polymers, while non-polar solvents swell/dissolve non-polar polymers.',
    ],
    blocks: [
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: 'Structure & Crystallinity',
            detail: 'Linear chains without bulky pendant groups pack tightly (PE > polyvinyl acetate). Polar groups induce dipole–dipole or H-bonding, raising degree of crystallinity (PVC > PE).',
          },
          {
            title: 'Configuration (Tacticity)',
            detail: 'Isotactic (pendant groups on same side) = highest crystallinity, sharp MP, greatest strength/density. Syndiotactic (alternating) = intermediate. Atactic (random) = least crystalline.',
          },
          {
            title: 'Tensile Strength',
            detail: 'Increases with molecular weight, polar groups, cross-linking, and intermolecular attraction. Melt viscosity rises gradually then steeply with MW.',
          },
          {
            title: 'Elasticity & Plasticizers',
            detail: 'Coiled entangled chains straighten under stress and recoil on release. Bulky/aromatic/polar groups reduce elasticity; vulcanization improves elastic recovery. Plasticizers like Ph₃PO₄ slip between chains to make rigid polymers flexible.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Thermoplastic vs. Thermosetting Polymers',
      },
      {
        type: 'table',
        headers: ['Property', 'Thermoplastic', 'Thermosetting'],
        rows: [
          ['Effect of heat', 'Softens on heating, hardens on cooling (remoldable)', 'Hardens on heating; cannot be remolded (strong heat degrades it)'],
          ['Interchain bonding', 'Weak Van der Waals, dipole–dipole, or H-bonds', 'Strong 3D covalent cross-linked bonds'],
          ['Examples', 'Polyethylene, Polypropylene, Polystyrene', 'Bakelite, Aniline-aldehyde resin, Urea-formaldehyde resin'],
        ],
      },
      {
        type: 'heading',
        text: 'Chemical Resistance Rules',
      },
      {
        type: 'bullets',
        items: [
          'Polar polymers (e.g., containing −OH, −COOH) are attacked by polar liquids (H₂O, alcohol).',
          'Non-polar polymers (e.g., −CH₃, −C₆H₅) resist polar liquids but swell/dissolve in non-polar solvents (petrol, benzene, CCl₄).',
          'Residual double bonds (e.g., natural rubber / polyisoprene) undergo degradation in air and UV light.',
          'Dense chain packing resists solvent penetration. Swelling ↓ as MW ↑; Solubility ↓ as cross-linking ↑.',
        ],
      },
    ],
    quickCheck: {
      question: 'Which additive is mentioned in the notes as a plasticizer that makes hard polymers flexible?',
      options: ['AlCl₃', 'Ph₃PO₄ (triphenyl phosphate)', 'NH₄S₂O₈', 'HCN'],
      correctIndex: 1,
      explanation: 'Plasticizers such as Ph₃PO₄ enter between polymer chains to reduce intermolecular forces and increase flexibility.',
    },
  },
  {
    id: 'poly-elastomers-biodeg',
    moduleId: 'polymers',
    order: 4,
    title: 'Butyl Rubber & Biodegradable Polymers',
    pdfPageRef: 'Part 2 · pp. 8–10',
    summary: 'Synthetic gas-impermeable butyl rubber synthesized at −95 °C, plus microbial breakdown of natural, synthetic, and PHA biodegradable polymers.',
    keyTakeaways: [
      'Butyl rubber is a copolymer of isobutylene + 5–10% isoprene using anhydrous AlCl₃ in CH₃Cl at −95 °C.',
      'Isoprene adds unsaturation so the rubber can be vulcanized; antioxidants prevent degradation.',
      'Biodegradation occurs in two stages: Fragmentation (hydrolysis/oxidation) → Mineralisation (CO₂, H₂O, CH₄, biomass).',
    ],
    blocks: [
      {
        type: 'heading',
        text: 'Butyl Rubber Synthesis & Properties',
      },
      {
        type: 'reaction',
        title: 'Copolymerization of Butyl Rubber',
        reactants: 'Isobutylene (CH₂=C(CH₃)₂) + Isoprene (5–10%, CH₂=C(CH₃)−CH=CH₂)',
        conditions: 'Anhydrous AlCl₃ in CH₃Cl at −95 °C',
        products: 'Finely powdered Butyl rubber (mixed with antioxidants & dried)',
        mechanism: 'Isoprene introduces double-bond unsaturation along the backbone to enable vulcanization.',
      },
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: 'Key Properties',
            detail: 'Excellent resistance to gas & moisture permeation, good chemical inertness, and strong electrical insulation.',
          },
          {
            title: 'Applications',
            detail: 'Vacuum operation seals, tire inner liners & tubes (air retention), high-voltage wire/cable insulation, and hydraulic systems with synthetic fluids.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Biodegradable Polymers',
      },
      {
        type: 'formula',
        label: 'Two-Step Degradation Pathway',
        equation: 'Macromolecules  —[Fragmentation: hydrolysis/oxidation]→  Oligomers/Monomers  —[Mineralisation]→  CO₂, H₂O, CH₄, Biomass',
      },
      {
        type: 'grid',
        columns: 3,
        items: [
          {
            title: 'Natural',
            detail: 'Collagen, cellulose, starch, chitosan, fibrin.',
          },
          {
            title: 'Synthetic',
            detail: 'Polyesters, polyanhydrides, polyphosphazenes, polyphosphoesters.',
          },
          {
            title: 'Microbial',
            detail: 'Poly-β-hydroxyalkanoates (PHA).',
          },
        ],
      },
      {
        type: 'bullets',
        items: [
          'Physical factors affecting degradation: structure, molecular weight, branching, crystallinity, and solubility.',
          'Environmental factors: pH, O₂ availability, light, temperature, humidity, and active microorganisms.',
          'Advantages: reduced greenhouse gas emissions, natural microbial breakdown, easy recycling, lower manufacturing energy, no harmful residues, faster decomposition.',
          'Applications: organic waste collection, agriculture/horticulture, food packaging, disposable tableware, drug delivery & dissolvable sutures.',
        ],
      },
    ],
    quickCheck: {
      question: 'Why is 5–10% isoprene added to isobutylene when synthesizing butyl rubber?',
      options: ['To lower the reaction temperature', 'To introduce unsaturation for vulcanization', 'To make the polymer water-soluble', 'To eliminate antioxidants'],
      correctIndex: 1,
      explanation: 'Isobutylene alone produces a saturated chain; adding small amounts of isoprene inserts double bonds that permit cross-linking (vulcanization).',
    },
  },
  {
    id: 'poly-adhesives-epoxy',
    moduleId: 'polymers',
    order: 5,
    title: 'Adhesives & Epoxy Resin',
    pdfPageRef: 'Part 2 · pp. 10–12',
    summary: 'How curing agents cross-link adhesive resins into thermosets, with the complete synthesis of Bisphenol A, epichlorohydrin, and Araldite/Epon.',
    keyTakeaways: [
      'Adhesive pairings: PF → Rubber, UF → Wood, Epoxy resin → Metal, wood, glass, concrete, leather.',
      'Epoxy resin (Araldite / Epon) is produced by condensing Bisphenol A with excess epichlorohydrin in NaOH.',
      'Curing agents (diamines, dicarboxylic acids, acid anhydrides) turn linear pre-polymers into 3D cross-linked networks.',
    ],
    blocks: [
      {
        type: 'heading',
        text: 'Adhesives & Substrate Matching',
      },
      {
        type: 'prose',
        text: 'Adhesives are low-molecular-weight polymers applied in solvent that solidify via a curing agent, causing cross-linking into a thermoset solid. Natural examples: gum, glue, starch. Synthetic examples: PF, UF, epoxides.',
      },
      {
        type: 'table',
        headers: ['Synthetic Adhesive', 'Primary Substrate(s)'],
        rows: [
          ['PF (Phenol-formaldehyde)', 'Rubber'],
          ['UF (Urea-formaldehyde)', 'Wood'],
          ['Epoxy Resin (Araldite / Epon)', 'Metal, wood, glass, concrete, leather, ceramic'],
        ],
      },
      {
        type: 'heading',
        text: 'Epoxy Resin Multi-Step Synthesis',
      },
      {
        type: 'reaction',
        title: '1. Bisphenol A Formation',
        reactants: '2 Phenol + Acetone ((CH₃)₂C=O)',
        conditions: 'H⁺ catalyst, −H₂O',
        products: 'Bisphenol A (two phenolic rings linked by −C(CH₃)₂−)',
      },
      {
        type: 'reaction',
        title: '2. Epichlorohydrin Formation',
        reactants: 'Propene → Allyl chloride (Cl₂, 500 °C) → 1,3-dichloro-2-propanol (+ 1,2-isomer, HOCl)',
        conditions: 'NaOH (−NaCl)',
        products: 'Epichlorohydrin (Cl−CH₂−epoxide ring)',
      },
      {
        type: 'reaction',
        title: '3. Epoxy Resin Condensation',
        reactants: 'Excess Epichlorohydrin + Bisphenol A',
        conditions: 'NaOH',
        products: 'Epoxy resin pre-polymer capped with active terminal epoxy rings',
        mechanism: 'Excess epichlorohydrin ensures both end groups remain highly reactive epoxide rings. Adding diamines, dicarboxylic acids, or acid anhydrides creates a 3D cross-linked solid.',
      },
      {
        type: 'bullets',
        items: [
          'Properties: excellent adhesion, high resistance to water/acid/base/corrosive chemicals, high mechanical strength, low moisture absorption, good insulation.',
          'Applications: aerospace & defence, bonding glass/metal/leather/wood/ceramic, antiskid floor coatings, laminating materials, crease- & shrinkage-resistant fabrics.',
        ],
      },
    ],
    quickCheck: {
      question: 'Why is excess epichlorohydrin used during epoxy resin synthesis?',
      options: ['To dissolve the NaCl byproduct', 'To ensure reactive epoxy groups cap both chain ends', 'To make the resin thermoplastic', 'To prevent Bisphenol A from reacting'],
      correctIndex: 1,
      explanation: 'Excess epichlorohydrin guarantees terminal epoxide rings on the oligomer so curing agents can cross-link it into a strong 3D thermoset.',
    },
  },
  {
    id: 'poly-composites-pmma-kevlar-carbon',
    moduleId: 'polymers',
    order: 6,
    title: 'Composites, PMMA, Kevlar & Carbon Fiber',
    pdfPageRef: 'Part 2 · pp. 12–17',
    summary: 'High-strength matrix-plus-fiber engineering materials: optical-grade Plexiglass (PMMA), ballistic Kevlar, and graphitized carbon fiber (CFRP).',
    keyTakeaways: [
      'Polymer composites combine a polymer matrix (polyester, epoxy, phenolic, silicone) with high-strength fibers (glass, boron, carbon, aramid, Al).',
      'Kevlar is 5× stronger than steel due to intermolecular H-bonds (C=O···H–N) AND aromatic stacking interactions.',
      'Carbon fibers (5–10 µm) are made from PAN via Polymerization → Cyclisation → Oxidative treatment (700 °C) → Graphitisation (2000 °C, inert).',
    ],
    blocks: [
      {
        type: 'heading',
        text: 'Polymer Composites Architecture',
      },
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: 'Matrix Phase',
            detail: 'Polyester, epoxy, phenolic, silicone, melamine, vinyl derivatives.',
          },
          {
            title: 'Fiber Reinforcement',
            detail: 'Glass fiber, boron filaments, carbon fibers, aramid (aromatic polyamide), aluminium fiber.',
          },
        ],
      },
      {
        type: 'heading',
        text: '1. PMMA (Poly Methyl Methacrylate / Plexiglass)',
      },
      {
        type: 'reaction',
        title: 'Acetone → MMA → PMMA Route',
        reactants: 'Acetone + HCN → Acetone cyanohydrin → H₂SO₄ hydrolysis → Methacrylic acid → CH₃OH/H⁺ esterification → MMA',
        conditions: 'Bulk suspension polymerization, Peroxides (free radical)',
        products: 'PMMA (amorphous thermoplastic, moldable at 60–80 °C)',
      },
      {
        type: 'prose',
        text: 'Key properties: glossy transparent finish, excellent optical clarity, scratch/UV/weather resistant, inert to acids, dissolves in organic solvents. Used as glass substitute, construction, auto, healthcare, lamps, cosmetics, electronics, and solar devices.',
      },
      {
        type: 'heading',
        text: '2. Kevlar (Poly-paraphenyleneterephthalamide)',
      },
      {
        type: 'reaction',
        title: 'Aramid Fiber Condensation',
        reactants: '1,4-phenylenediamine (p-phenylenediamine) + 1,4-benzenedicarbonyl chloride (terephthaloyl chloride)',
        conditions: 'Condensation',
        products: 'Kevlar polyamide chains',
        mechanism: 'About 5× stronger than steel due to (1) intermolecular H-bonds between carbonyl (C=O) and NH centers, and (2) aromatic ring stacking between adjacent strands.',
      },
      {
        type: 'bullets',
        items: [
          'Applications: combat helmets, ballistic masks, bulletproof jackets, cut/heat gloves, bike tire liners, boat hulls, aircraft panels, offshore drilling ropes, car brakes, archery strings.',
          'Reinforced Kevlar Composite (Kevlar + Epoxy): F1 monocoque bodies, helicopter rotor blades, kayaks, tennis & squash racquets.',
          'Disadvantages: requires special cutting scissors & drills; fiber is hygroscopic (absorbs moisture).',
        ],
      },
      {
        type: 'heading',
        text: '3. Carbon Fibers & CFRP',
      },
      {
        type: 'formula',
        label: '4-Step PAN → Carbon Fiber Synthesis (5–10 µm diameter)',
        equation: 'Acrylonitrile → [Polymerization] → PAN → [Cyclisation, low T] → [Oxidation, 700 °C, −H₂] → [Graphitisation, 2000 °C inert, −H₂] → Carbon Fiber',
      },
      {
        type: 'table',
        headers: ['Material / Concept', 'Key Distinction from Notes'],
        rows: [
          ['Ordered vs. Turbostratic', 'Regular interlocked graphite-like sheets vs. haphazardly folded/crumpled sheets'],
          ['Disadvantages of Carbon Fiber', 'Expensive; releases volatile toxic HCN byproduct during synthesis'],
          ['CFRP (Carbon Fiber + Epoxy)', 'Lightweight, high strength:weight, low CTE, high electrical conductivity (used in aerospace, auto, civil, sports, acoustics, textile/paper, power)'],
        ],
      },
    ],
    quickCheck: {
      question: 'What two intermolecular interactions explain why Kevlar is roughly 5 times stronger than steel?',
      options: [
        'Ionic bonds and metallic bonds',
        'Intermolecular H-bonds (C=O···H–N) and aromatic stacking',
        'Disulfide bridges and London dispersion only',
        'Epoxy cross-links and covalent sulfur bridges',
      ],
      correctIndex: 1,
      explanation: 'Adjacent Kevlar strands lock together through strong C=O···H–N hydrogen bonds supplemented by aromatic π-ring stacking.',
    },
  },
  {
    id: 'poly-conducting-mw',
    moduleId: 'polymers',
    order: 7,
    title: 'Conducting Polymers, Avg. MW & PDI',
    pdfPageRef: 'Part 2 · pp. 18–20',
    summary: 'Synthetic metals enabled by conjugated π-electrons and three doping routes, plus number-, weight-, and viscosity-average molecular weight formulas.',
    keyTakeaways: [
      'Conduction requires a linear backbone, extensive conjugation (alternating double bonds), and delocalized π-electrons.',
      'Three doping methods: oxidative (p-doping), reductive (n-doping), and protonic acid doping (polyaniline).',
      'For polydisperse polymers: M̄n < M̄v < M̄w and Polydispersity Index PDI = M̄w / M̄n > 1 (PDI = 1 means monodisperse).',
    ],
    blocks: [
      {
        type: 'heading',
        text: 'Conducting Polymers ("Synthetic Metals")',
      },
      {
        type: 'prose',
        text: 'Ordinary polymers insulate because they lack free electrons. Conjugated organic polymers conduct when doped with electron acceptors or donors. Syllabus examples: Polyacetylene, Polyphenylene, Polypyrrole, Polythiophene, Polyaniline, Poly(phenylene-vinylene).',
      },
      {
        type: 'grid',
        columns: 3,
        items: [
          {
            title: 'Oxidative (p-doping)',
            detail: 'Oxidizing agent (I₂ in CCl₄, HBr) removes π-electrons, creating positively charged radical cations (CH⁺ / I₃⁻) as charge carriers.',
          },
          {
            title: 'Reductive (n-doping)',
            detail: 'Reducing agent (Na naphthalide in THF) donates electrons, forming negatively charged radical anions (Na⁺ / CH⁻).',
          },
          {
            title: 'Protonic Acid Doping',
            detail: 'Polyaniline partially oxidized with (NH₄)₂S₂O₈, then protonated with 1 M HCl at imine nitrogens to generate +/− charge carriers.',
          },
        ],
      },
      {
        type: 'prose',
        text: 'Applications: rechargeable battery electrodes (high power:weight), PCB tracks, humidity/gas/radiation/biosensors, electrochromic display windows, information storage, gas-separation membranes, LEDs, fuel cells, and electrocatalysis.',
      },
      {
        type: 'heading',
        text: 'Average Molecular Weight & PDI',
      },
      {
        type: 'table',
        headers: ['Metric', 'Formula', 'Measured By & Key Rule'],
        rows: [
          ['Number Avg (M̄n)', 'Σ(nᵢMᵢ) / Σnᵢ', 'Colligative properties · depends only on number of chains, not size'],
          ['Weight Avg (M̄w)', 'Σ(mᵢMᵢ)/Σmᵢ = Σ(nᵢMᵢ²)/Σ(nᵢMᵢ)', 'Sedimentation velocity & light scattering · biased toward heavier chains'],
          ['Viscosity Avg (M̄v)', '[ Σ(nᵢMᵢ^(1+a)) / Σ(nᵢMᵢ) ]^(1/a)', 'Mark–Houwink parameter 0.5 ≤ a ≤ 0.9 · lies closer to M̄w'],
          ['PDI', 'M̄w / M̄n', 'PDI = 1 → monodisperse (equal lengths) · PDI > 1 → polydisperse'],
        ],
      },
      {
        type: 'formula',
        label: 'Universal Ordering for Polydisperse Samples',
        equation: 'M̄n  <  M̄v  <  M̄w',
      },
      {
        type: 'lab-link',
        labId: 'mw-pdi',
        title: 'Launch Molecular Weight & PDI Calculator',
        description: 'Enter custom polymer fractions (nᵢ, Mᵢ) and tune the Mark–Houwink parameter a to compute M̄n, M̄v, M̄w, and PDI live with a distribution plot.',
      },
    ],
    quickCheck: {
      question: 'Which experimental method is used to determine the Number Average Molecular Weight (M̄n)?',
      options: ['Light scattering', 'Sedimentation velocity', 'Colligative properties', 'X-ray diffraction'],
      correctIndex: 2,
      explanation: 'Colligative properties count the number of solute molecules rather than their mass, so they directly measure M̄n.',
    },
  },
  {
    id: 'poly-oled',
    moduleId: 'polymers',
    order: 8,
    title: 'Organic Light Emitting Diodes (OLEDs)',
    pdfPageRef: 'Part 2 · pp. 21–23',
    summary: '5-layer electroluminescent organic displays, electron–hole recombination physics, 6 OLED architectures, advantages, and limitations.',
    keyTakeaways: [
      'Stack bottom-to-top: Glass Substrate → Anode (ITO) → Conductive Layer (hole transport) → Emissive Layer (e⁻ transport & light) → Cathode (Mg).',
      'Color depends on the organic emitter molecule; brightness/intensity depends on current density.',
      'AMOLED uses a TFT array backplane (lower power, large displays); PMOLED uses perpendicular strips (higher power, small screens).',
    ],
    blocks: [
      {
        type: 'heading',
        text: '5-Layer OLED Construction & Working',
      },
      {
        type: 'table',
        headers: ['Layer (Top → Bottom)', 'Material / Composition', 'Primary Role'],
        rows: [
          ['1. Cathode', 'Metals such as Mg', 'Injects electrons (e⁻) when voltage is applied'],
          ['2. Emissive Layer', 'Organic polymer (e.g., polyfluorene)', 'Transports e⁻ from cathode; recombination site emitting light'],
          ['3. Conductive Layer', 'Organic polymer (e.g., aniline / polyaniline)', 'Transports holes (+) from anode'],
          ['4. Anode', 'Indium Tin Oxide (ITO), transparent', 'Removes e⁻ / injects holes; lets light pass out'],
          ['5. Substrate', 'Glass (or flexible foil/plastic)', 'Mechanical support base'],
        ],
      },
      {
        type: 'formula',
        label: 'Emission Control Rules',
        equation: 'Color  ∝  Organic molecule used     |     Intensity  ∝  Current density',
        note: 'Recombination of electrons and holes happens closer to the emissive layer.',
      },
      {
        type: 'lab-link',
        labId: 'oled-sim',
        title: 'Run the Interactive OLED 5-Layer Simulator',
        description: 'Apply voltage, change current density, and switch organic emitters to watch holes and electrons recombine into light.',
      },
      {
        type: 'heading',
        text: 'Six Types of OLED (Mind Map)',
      },
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: 'Passive Matrix (PMOLED)',
            detail: 'Perpendicular strips of anode & cathode; external circuitry drives pixel intersections. Higher power usage → small screens.',
          },
          {
            title: 'Active Matrix (AMOLED)',
            detail: 'Full continuous layers with a thin-film transistor (TFT) backplate matrix. Lower power than PMOLED → large displays.',
          },
          {
            title: 'White OLED',
            detail: 'Uniform, brighter, more energy efficient than fluorescent bulbs with true-color incandescent quality → large lighting systems.',
          },
          {
            title: 'Foldable OLED',
            detail: 'Flexible metallic foil or plastic substrates; ultra-thin, lightweight, reduces breakage → cell phones & PDAs.',
          },
          {
            title: 'Transparent OLED',
            detail: 'Transparent substrate, anode, and cathode; light passes in both directions (active or passive) → projector screens & smart glasses.',
          },
          {
            title: 'Top-Emitting OLED',
            detail: 'Opaque or reflective substrate; ideal for active matrix → small card displays.',
          },
        ],
      },
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: 'Advantages',
            detail: 'Thinner, lighter, brighter, flexible vs. LCD/LED; lower power; easier to produce; wide viewing angle (up to 170°); high contrast & fast response time.',
          },
          {
            title: 'Disadvantages & Applications',
            detail: 'Shorter lifespan, expensive manufacturing, easily damaged by water. Used in mobile phones, A/V players, digital cameras, OLED TVs, lamps, watches, headsets & infotainment.',
          },
        ],
      },
    ],
    quickCheck: {
      question: 'Why does AMOLED consume less power than PMOLED?',
      options: ['It eliminates the anode', 'Its TFT array backplate drives pixels more efficiently', 'It uses opaque glass substrates', 'It operates without an emissive layer'],
      correctIndex: 1,
      explanation: 'AMOLED includes an integrated Thin-Film Transistor (TFT) array that requires less power than PMOLED external strip circuitry.',
    },
  },

  // ===================== GREEN CHEMISTRY (2 lessons) =====================
  {
    id: 'green-principles-1',
    moduleId: 'green-chemistry',
    order: 1,
    title: 'Core Goals & Principles 1–6',
    pdfPageRef: 'Part 3 · p. 2',
    summary: 'Designing chemical products and processes to eliminate hazardous substances, maximize atom economy, and lower energy demand.',
    keyTakeaways: [
      'Atom Economy %AE = (FW of atoms used / FW of all reactants) × 100.',
      'Addition and rearrangement reactions achieve 100% atom economy (greenest syntheses).',
      'Safer solvents include aqueous media, liquid CO₂, ionic liquids, and solvent-free synthesis — avoid chloroform and pyridine.',
    ],
    blocks: [
      {
        type: 'prose',
        text: 'Green chemistry applies a set of principles that reduce or eliminate the use and generation of hazardous substances across the design, manufacture, and application of chemical products. It focuses on: (1) reducing, recycling, and eliminating toxic substances, (2) finding eco-friendly alternatives, and (3) sustainable development, business, and living practices.',
      },
      {
        type: 'formula',
        label: 'Atom Economy Formula',
        equation: '% Atom Economy = (FW of atoms used in desired product / FW of all reactants) × 100',
        note: 'Addition & Rearrangement → 100% AE (green) · Substitution → moderate AE · Elimination → low AE.',
      },
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: '1. Prevent Waste',
            detail: 'Synthesize only the targeted product with minimum wastage. Waste adds cost and time for disposal.',
          },
          {
            title: '2. Atom Economy',
            detail: 'Maximize incorporation of all reactant materials into the final product with maximum yield.',
          },
          {
            title: '3. Safer Synthesis',
            detail: 'Avoid generating hazardous substances; protect health & environment.',
            sub: 'Example: Prepare polyurethane via green route instead of toxic phosgene gas.',
          },
          {
            title: '4. Design Benign Chemicals (Safe Products)',
            detail: 'Preserve product efficacy while reducing toxicity and eliminating side effects (crucial in cosmetics & pharmaceuticals).',
          },
          {
            title: '5. Safer Solvents & Conditions',
            detail: 'Avoid solvents and separating agents when possible; otherwise use greener options: aqueous medium, liquid CO₂, ionic liquids (e.g., N-ethylpyridinium cation with BF₄⁻), or solvent-free synthesis.',
            sub: 'Avoid carcinogenic chloroform and pyridine.',
          },
          {
            title: '6. Design for Energy Efficiency',
            detail: 'Run reactions under mild conditions with shorter duration. Use bio-, homo-, or heterogeneous catalysts to lower activation energy. Modern methods: solvent-free, microwave irradiation, ultrasound.',
          },
        ],
      },
      {
        type: 'lab-link',
        labId: 'atom-economy',
        title: 'Open Atom Economy Calculator',
        description: 'Compare Addition, Rearrangement, Substitution, and Elimination reaction presets or enter custom reactant/product formula weights.',
      },
    ],
    quickCheck: {
      question: 'Which two reaction classes achieve 100% atom economy?',
      options: ['Substitution and elimination', 'Addition and rearrangement', 'Elimination and combustion', 'Condensation and hydrolysis'],
      correctIndex: 1,
      explanation: 'In both addition and rearrangement reactions, every reactant atom is retained in the final desired product, giving %AE = 100%.',
    },
  },
  {
    id: 'green-principles-2',
    moduleId: 'green-chemistry',
    order: 2,
    title: 'Principles 7–12 & Industrial Safety',
    pdfPageRef: 'Part 3 · p. 2',
    summary: 'Renewable feedstocks, avoiding protecting groups, catalysis, degradable design, real-time monitoring, and preventing chemical accidents.',
    keyTakeaways: [
      'Temporary blocking/protecting groups waste atoms and reduce atom economy — avoid unnecessary derivatives.',
      'Catalysts outperform stoichiometric reagents through selectivity, recyclability, high yield/purity, and lower energy.',
      'Real-time analysis monitors hazardous intermediates; inherently safer chemistry prevents disasters like the Bhopal Gas Tragedy.',
    ],
    blocks: [
      {
        type: 'grid',
        columns: 2,
        items: [
          {
            title: '7. Use of Renewable Feedstocks',
            detail: 'Prefer biomass and agricultural wastes over depleting coal or petroleum feedstocks whenever technically and economically viable.',
          },
          {
            title: '8. Reduce Derivatives',
            detail: 'Avoid unnecessary temporary modifications (blocking groups, protection/deprotection steps) because they generate extra waste and are excluded from the final product.',
          },
          {
            title: '9. Catalysis',
            detail: 'Catalysts speed up reactions, are recyclable and highly selective, cut energy use, and deliver high yield & purity. Avoid stoichiometric reagents that require excess chemicals.',
          },
          {
            title: '10. Design for Degradation',
            detail: 'Design products to break down into innocuous substances instead of persisting and bioaccumulating.',
            sub: 'Critical for insecticides, pesticides, and polymers.',
          },
          {
            title: '11. Real-Time Analysis for Pollution Prevention',
            detail: 'Continuously monitor and control hazardous substance formation during processing. Recycle unreacted reactants to minimize chemical usage.',
          },
          {
            title: '12. Accident Prevention',
            detail: 'Choose substances and states that minimize fires, explosions, and toxic releases; equip plants with robust safety systems.',
            sub: 'Classic historical lesson: Bhopal Gas Tragedy.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Quick Summary: All 12 Green Principles Checklist',
      },
      {
        type: 'table',
        headers: ['#', 'Principle', 'Core Exam Keyword'],
        rows: [
          ['1', 'Prevent Waste', 'Target product only, avoid disposal cost'],
          ['2', 'Atom Economy', 'Addition & rearrangement = 100% AE'],
          ['3', 'Safer Synthesis', 'Polyurethane without toxic phosgene'],
          ['4', 'Safe Products / Benign Chemicals', 'High efficacy, zero side effects'],
          ['5', 'Safer Solvents', 'Water, liq. CO₂, ionic liquids; no chloroform/pyridine'],
          ['6', 'Energy Efficiency', 'Mild conditions, microwave, ultrasound'],
          ['7', 'Renewable Feedstocks', 'Biomass & agri-waste vs. petroleum/coal'],
          ['8', 'Reduce Derivatives', 'No blocking / protection-deprotection'],
          ['9', 'Catalysis', 'Selective & recyclable vs. stoichiometric'],
          ['10', 'Design for Degradation', 'No persistence or bioaccumulation'],
          ['11', 'Pollution Prevention (Analysis)', 'Real-time monitoring & reactant recycle'],
          ['12', 'Accident Prevention', 'Prevent fires/explosions; Bhopal lesson'],
        ],
      },
    ],
    quickCheck: {
      question: 'Why does the "Reduce Derivatives" principle discourage blocking/protecting groups?',
      options: ['They speed up the reaction too much', 'They lower atom efficiency and generate extra waste', 'They replace renewable feedstocks', 'They increase product toxicity only in water'],
      correctIndex: 1,
      explanation: 'Temporary protecting groups are not incorporated into the final product, which lowers atom economy and creates unnecessary waste.',
    },
  },
];
