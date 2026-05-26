export const machines = [
  {
    tag: 'CNC VMC',
    model: 'Model: CVM-1370',
    name: 'COSMOS Vertical Machine',
    description:
      'Engineered for high-torque surface processing without an Automatic Tool Changer (ATC), facilitating deep milling on heavy workpieces.',
    specs: [
      { label: 'Milling Table:', value: '1450 x 650 mm' },
      { label: 'X-Axis Travel:', value: '1300 mm' },
      { label: 'Y-Axis Travel:', value: '700 mm' },
      { label: 'Z-Axis Travel:', value: '700 mm' },
    ],
    limits: { x: 1300, y: 700, z: 700 },
  },
  {
    tag: '4-AXIS VMC',
    model: 'Model: LMW J6',
    name: 'LMW - J6 Machine',
    description:
      'Equipped with an Automatic Tool Changer (ATC) and 4-axis preparation to process multi-angled surfaces with clean accuracy.',
    specs: [
      { label: 'Milling Table:', value: '1200 x 600 mm' },
      { label: 'X-Axis Travel:', value: '1050 mm' },
      { label: 'Y-Axis Travel:', value: '600 mm' },
      { label: 'Z-Axis Travel:', value: '600 mm' },
    ],
    limits: { x: 1050, y: 600, z: 600 },
  },
  {
    tag: 'PRECISION DRIL',
    model: 'Multiple Stations',
    name: 'Hole Boring & Auxiliaries',
    description:
      'Includes a Jig Boring Machine for high precision. Supported by M1TR Vertical Turret DRO and Universal Milling setups.',
    specs: [
      { label: 'Boring Precision:', value: '5µm - 10µm' },
      { label: 'Max workpiece size:', value: '950x800x450 mm' },
      { label: 'Weld Setup:', value: 'CO2 / Arc Welders' },
      { label: 'Weld Precision:', value: 'Within 2 mm' },
    ],
    limits: { x: 950, y: 800, z: 450 },
  },
];

export const simulatorMachines = [
  { id: 'Cosmos', name: 'COSMOS CNC VMC', limitLabel: '1300 x 700 x 700 mm limit', limits: { x: 1300, y: 700, z: 700 } },
  { id: 'Lmw', name: 'LMW J6 VMC', limitLabel: '1050 x 600 x 600 mm limit', limits: { x: 1050, y: 600, z: 600 } },
  { id: 'Boring', name: 'Jig Boring Machine', limitLabel: '950 x 800 x 450 mm limit', limits: { x: 950, y: 800, z: 450 } },
];
