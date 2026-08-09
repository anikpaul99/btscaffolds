export const calculateQuote = (linearMetres, height, weeklyHire) => {
  // Rate selection based on height
  let ratePerSqm;
  if (height <= 8) ratePerSqm = 33;
  else if (height <= 11) ratePerSqm = 43;
  else ratePerSqm = 47;

  // Calculate SQM
  const sqm = linearMetres * height;

  // Labour Cost = SQM × Rate (NOT FIXED!)
  const labour = ratePerSqm * sqm;

  // Weekly hire calculation
  const weeklyHireRate = 4.2;
  const weeklyHireAmount = weeklyHireRate * sqm;
  const totalWeeklyHire = weeklyHireAmount * weeklyHire;

  // Transport (minimum $600)
  const transportRate = 8.0;
  const transport = Math.max(transportRate * sqm, 600);

  // Base total
  const baseTotal = labour + totalWeeklyHire + transport;

  // GST calculation (10%)
  const gstInclusive = baseTotal * 1.1;

  // Price range (±25%)
  const minPrice = gstInclusive * 0.75;
  const maxPrice = gstInclusive * 1.25;

  return {
    sqm: Math.round(sqm),
    labour: Math.round(labour),
    baseTotal: Math.round(baseTotal),
    gstInclusive: Math.round(gstInclusive),
    minPrice: Math.round(minPrice),
    maxPrice: Math.round(maxPrice),
    dailyRate: Math.round(gstInclusive / (weeklyHire * 7)),
    ratePerSqm,
    totalWeeklyHire: Math.round(totalWeeklyHire),
    transport: Math.round(transport),
  };
};
