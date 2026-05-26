export function calculateRfqEstimate({ target, material, volume, qa }) {
  let designHrs = 24;
  let totalDays = 10;

  if (target === 'dies') {
    designHrs += 20;
    totalDays += 10;
  } else if (target === 'casting') {
    designHrs += 16;
    totalDays += 8;
  } else if (target === 'fabrication') {
    designHrs += 8;
    totalDays += 6;
  } else if (target === 'machining') {
    designHrs -= 8;
    totalDays -= 3;
  }

  if (material === 'h13' || material === 'd2') {
    totalDays += 4;
    designHrs += 4;
  } else if (material === 'ci') {
    totalDays += 6;
  }

  if (volume === 'batch-s') totalDays += 3;
  else if (volume === 'batch-m') totalDays += 7;
  else if (volume === 'mass') totalDays += 14;

  let qaDaysAdder = 0;
  if (qa.cmm) qaDaysAdder += 1;
  if (qa.fea) {
    designHrs += 8;
    qaDaysAdder += 1;
  }
  if (qa.hardening) qaDaysAdder += 2;
  if (qa.welding) qaDaysAdder += 1;

  totalDays += qaDaysAdder;

  const p1 = Math.ceil(totalDays * 0.25);
  const p2 = Math.ceil(totalDays * 0.5);
  const p3 = totalDays - (p1 + p2);

  return {
    designHrs,
    totalDays,
    phase1: p1,
    phase2: p2,
    phase3: p3,
  };
}
