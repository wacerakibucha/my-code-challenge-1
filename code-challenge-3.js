/**
 * Function to calculate all deductions and final take-home pay
 */
function calculateNetSalary(basic, benefits) {
  // Gross = everything you earn before deductions
  const gross = basic + benefits;

  // --- NSSF (Kenya, Feb 2025 rules) ---
  // NSSF has two tiers:
  //   Tier I: 6% of the first 8,000
  //   Tier II: 6% of everything above 8,000 up to 72,000
  const tier1Limit = 8000;
  const tier2Limit = 72000;
  let nssf = 0;
  if (gross <= tier1Limit) {
    nssf = gross * 0.06;
  } else {
    const tier1 = tier1Limit * 0.06;
    const tier2 = Math.min(gross, tier2Limit) > tier1Limit 
      ? (Math.min(gross, tier2Limit) - tier1Limit) * 0.06 
      : 0;
    nssf = tier1 + tier2;
  }

  // --- SHIF (replaced NHIF) ---
  // SHIF = 2.75% of gross
  // Minimum deduction is 300
  let shif = gross * 0.0275;
  if (shif < 300) shif = 300;

  // --- PAYE (Income Tax, July 2023 bands) ---
  // Tax is charged in bands (progressively).
  // We deduct NSSF first, then apply tax rates on the remaining income.
  let taxableIncome = gross - nssf;  
  let paye = 0;

  const bands = [
    { limit: 24000, rate: 0.10 },   // 10% on first 24,000
    { limit: 8333, rate: 0.25 },    // 25% on the next 8,333
    { limit: 467667, rate: 0.30 },  // 30% up to 467,667
    { limit: 300000, rate: 0.325 }, // 32.5% up to 300,000
    { limit: Infinity, rate: 0.35 } // 35% on the rest
  ];

  let remaining = taxableIncome;
  for (let { limit, rate } of bands) {
    const amount = Math.min(remaining, limit);
    paye += amount * rate;
    remaining -= amount;
    if (remaining <= 0) break;
  }

  // Every Kenyan employee gets a fixed personal relief of 2,400
  const personalRelief = 2400;
  paye = Math.max(paye - personalRelief, 0);

  // --- Final Net Salary ---
  // What you actually take home after all deductions
  const net = gross - (nssf + shif + paye);

  return {
    basic,
    benefits,
    gross,
    nssf: Math.round(nssf),
    shif: Math.round(shif),
    paye: Math.round(paye),
    net: Math.round(net)
  };
}

// Ask the user for inputs
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter basic salary (KES): ", (basicInput) => {
  rl.question("Enter benefits (KES): ", (benefitsInput) => {
    const basic = Number(basicInput);
    const benefits = Number(benefitsInput);

    if (isNaN(basic) || isNaN(benefits)) {
      console.log(" Invalid input. Please enter numeric values only.");
      rl.close();
      return;
    }

    const result = calculateNetSalary(basic, benefits);

    console.log("\n--- Net Salary Breakdown ---");
    console.log(`Basic Salary: KES ${result.basic}`);
    console.log(`Benefits: KES ${result.benefits}`);
    console.log(`Gross Salary: KES ${result.gross}`);
    console.log(`NSSF Deduction: KES ${result.nssf}`);
    console.log(`SHIF Deduction: KES ${result.shif}`);
    console.log(`PAYE (Tax): KES ${result.paye}`);
    console.log(`Net Salary: KES ${result.net}`);
   
    rl.close();
  });
});
