export const serviceCategories = [
  { id: 'fixtures', label: 'Jigs & Fixtures' },
  { id: 'dies', label: 'Press Tool Dies' },
  { id: 'casting', label: 'Die Casting Molds' },
  { id: 'fabrication', label: 'Heavy Fabrication' },
];

export const serviceContent = {
  fixtures: {
    icon: 'wrench',
    badge: 'WELDING & MACHINING FIXTURES',
    title: 'Engineered For Ultra-Smooth Production Runs',
    description:
      'We develop precise welding jigs and customized machining fixtures to hold dimensional accuracy during heavy mass production. These custom systems ensure proper part alignment, decrease setup bottlenecks, and eliminate scrap rates during large batch runs.',
    features: ['Hardened Clamping Pins', 'Perfect Repeatability', 'Batch/Mass Optimization', 'Welding Heat Distribution'],
    visual: 'fixtures',
  },
  dies: {
    icon: 'layers',
    badge: 'PRESS TOOL SHAPING DIES',
    title: 'High Wear-Resistant Forming Tools',
    description:
      'We build robust, high-durability press tool dies used for stamping, trimming, piercing, and shaping sheet metal components. Utilizing hardened tool steels like D2, we protect tool structural lifespans from dynamic shearing stress.',
    features: ['Hardened D2 Core Inserts', 'Precision Guide Pillars', 'Punch & Die Clearances', 'Clean Sheared Edge finish'],
    visual: 'dies',
  },
  casting: {
    icon: 'cylinder',
    badge: 'GRAVITY & DIE CASTING MOLDS',
    title: 'Precision Die Molds & Core Boxes',
    description:
      'Specialized design and fine machining of gravity die casting (GDC) base plates, ejector pins, manifolds, and high-pressure core boxes. Every fluid path is simulated to minimize air pocket bubbles and achieve perfect metal solidification.',
    features: ['Perfect Cavity Surfaces', 'LPDC / GDC Base Plates', 'Core Cavity Plate VMC', 'Custom Ejection Systems'],
    visual: 'casting',
  },
  fabrication: {
    icon: 'combine',
    badge: 'ENGINEERING STRUCTURAL FABRICATION',
    title: 'Medium & Heavy Welded Assemblies',
    description:
      'Robust structural fabrication for machinery frames, compressor base beds, robot pallets, material handling conveyors, and heavy gearbox casings. We perform complete stress-relief verification across welded zones to maintain geometry.',
    features: ['Robot Pallet Bases', 'Heavy Compressor Beds', 'CO2 / Arc Welding lines', 'Stress-Relief Verification'],
    visual: 'fabrication',
  },
};

export const rfqTargets = [
  { value: 'fixtures', label: 'Jigs & Production Fixtures (Welding/Machining)' },
  { value: 'dies', label: 'Press Tool Dies (Sheet Metal Punch/Trimming)' },
  { value: 'casting', label: 'Die Casting Structure & Core Boxes (LPDC/GDC)' },
  { value: 'fabrication', label: 'Heavy Engineered Structural Fabrication' },
  { value: 'machining', label: 'CNC High-Precision Batch Component Machining' },
];

export const rfqMaterials = [
  { value: 'h13', label: 'Tool Steel H13 (Hardened Cavities & Molds)' },
  { value: 'd2', label: 'High-Wear D2 Tool Steel (Press Punch/Dies)' },
  { value: 'ms', label: 'Mild Steel - IS 2062 Grade (Heavy Structure Fabrication)' },
  { value: 'al6061', label: 'Aluminum 6061 / 7075 T6 Grade (Lightweight Jigs/Plates)' },
  { value: 'ci', label: 'Cast Iron casting structure (Foundry pattern based)' },
];

export const rfqVolumes = [
  { id: 'proto', label: 'Prototype' },
  { id: 'batch-s', label: '2-10 Pcs' },
  { id: 'batch-m', label: '11-50 Pcs' },
  { id: 'mass', label: '50+ Mass' },
];
