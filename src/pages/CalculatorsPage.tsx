import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { VERBATIM_COPY } from '../data/business';

type TabKey = 'repayment' | 'extra' | 'borrowing' | 'reverse';

const AUD = new Intl.NumberFormat('en-AU', {
  style: 'currency',
  currency: 'AUD',
  maximumFractionDigits: 0,
});

function calcMonthlyPayment(principal: number, annualRatePct: number, years: number): number {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRatePct / 100 / 12;
  if (r <= 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export function CalculatorsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('repayment');

  // 1. Loan Repayment State
  const [loanAmount, setLoanAmount] = useState(650000);
  const [interestRate, setInterestRate] = useState(6.15);
  const [loanTerm, setLoanTerm] = useState(30);
  const [freq, setFreq] = useState<'monthly' | 'fortnightly' | 'weekly'>('monthly');

  // 2. Extra Repayment State
  const [extraMonthly, setExtraMonthly] = useState(400);

  // 3. Borrowing Capacity State
  const [grossIncome, setGrossIncome] = useState(145000);
  const [monthlyExpenses, setMonthlyExpenses] = useState(3200);
  const [otherDebtsMonthly, setOtherDebtsMonthly] = useState(450);

  // 4. Reverse Mortgage State
  const [homeValue, setHomeValue] = useState(1100000);
  const [borrowerAge, setBorrowerAge] = useState(68);
  const [reverseRate, setReverseRate] = useState(8.25);
  const [reverseYears, setReverseYears] = useState(10);

  const repaymentResult = useMemo(() => {
    const monthly = calcMonthlyPayment(loanAmount, interestRate, loanTerm);
    const totalPayable = monthly * loanTerm * 12;
    const totalInterest = Math.max(0, totalPayable - loanAmount);
    const periodic =
      freq === 'monthly' ? monthly : freq === 'fortnightly' ? (monthly * 12) / 26 : (monthly * 12) / 52;
    return { monthly, periodic, totalPayable, totalInterest };
  }, [loanAmount, interestRate, loanTerm, freq]);

  const extraResult = useMemo(() => {
    const baseMonthly = calcMonthlyPayment(loanAmount, interestRate, loanTerm);
    const r = interestRate / 100 / 12;
    let bal = loanAmount;
    let months = 0;
    let totalInterestWithExtra = 0;
    const maxMonths = loanTerm * 12;
    while (bal > 0.01 && months < maxMonths) {
      const interest = bal * r;
      const payment = Math.min(bal + interest, baseMonthly + extraMonthly);
      totalInterestWithExtra += interest;
      bal = bal + interest - payment;
      months++;
    }
    const baseTotalInterest = Math.max(0, baseMonthly * maxMonths - loanAmount);
    const interestSaved = Math.max(0, baseTotalInterest - totalInterestWithExtra);
    const monthsSaved = Math.max(0, maxMonths - months);
    return {
      baseMonthly,
      newYears: Math.floor(months / 12),
      newRemMonths: months % 12,
      interestSaved,
      monthsSaved,
    };
  }, [loanAmount, interestRate, loanTerm, extraMonthly]);

  const borrowingResult = useMemo(() => {
    // Simplified illustrative Australian net-surplus model with +3% APRA buffer heuristic
    const estNetMonthly = (grossIncome * 0.72) / 12;
    const monthlySurplus = Math.max(0, estNetMonthly - monthlyExpenses - otherDebtsMonthly);
    const assessmentRate = (interestRate + 3.0) / 100 / 12;
    const n = loanTerm * 12;
    const maxLoan =
      assessmentRate > 0
        ? (monthlySurplus * (Math.pow(1 + assessmentRate, n) - 1)) /
          (assessmentRate * Math.pow(1 + assessmentRate, n))
        : monthlySurplus * n;
    return {
      estNetMonthly,
      monthlySurplus,
      indicativeMax: Math.max(0, Math.round(maxLoan / 1000) * 1000),
    };
  }, [grossIncome, monthlyExpenses, otherDebtsMonthly, interestRate, loanTerm]);

  const reverseResult = useMemo(() => {
    // Typical illustrative LVR schedule starting ~15% at 60 + 1% per year over 60 (capped ~45%)
    const agePct = Math.min(45, Math.max(15, 15 + (borrowerAge - 60)));
    const maxInitialAdvance = Math.round((homeValue * (agePct / 100)) / 1000) * 1000;
    const projectedBalance = maxInitialAdvance * Math.pow(1 + reverseRate / 100, reverseYears);
    return { agePct, maxInitialAdvance, projectedBalance };
  }, [homeValue, borrowerAge, reverseRate, reverseYears]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Loan Calculators', path: '/calculators/' },
  ];

  return (
    <>
      <SeoHead
        title="Mortgage & Borrowing Calculators | Hardee Mortgage Solutions"
        description="Illustrative Australian loan repayment, extra repayment, borrowing capacity and reverse mortgage calculators from Hardee Mortgage Solutions."
        canonicalPath="/calculators/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-obsidian arch-grid-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow-label text-gold block">Illustrative Planning Tools</span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              Mortgage & Loan Calculators
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              Estimate indicative repayments, extra repayment savings and borrowing capacity for discussion purposes.
              Exact borrowing figures depend on individual lender assessment and credit criteria.
            </p>
          </div>

          {/* Calculator Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Mortgage Calculators">
            {[
              { key: 'repayment' as const, label: 'Loan Repayment Calculator' },
              { key: 'extra' as const, label: 'Extra Repayment Calculator' },
              { key: 'borrowing' as const, label: 'How Much Can I Borrow?' },
              { key: 'reverse' as const, label: 'Reverse Mortgage Estimator' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 text-xs sm:text-sm px-4 py-2.5 rounded-full border transition-colors ${
                  activeTab === tab.key
                    ? 'border-gold bg-gold text-obsidian font-semibold'
                    : 'border-white/15 bg-graphite-900 text-neutral-300 hover:border-gold hover:text-white'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-graphite-950 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-7 corner-frame editorial-panel p-6 sm:p-8 rounded-2xl space-y-6">
            {(activeTab === 'repayment' || activeTab === 'extra') && (
              <>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <label htmlFor="calc-amount" className="text-neutral-300 font-medium">
                      Loan Amount
                    </label>
                    <span className="text-gold font-semibold">{AUD.format(loanAmount)}</span>
                  </div>
                  <input
                    id="calc-amount"
                    type="range"
                    min={50000}
                    max={2500000}
                    step={10000}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-[#DEC936]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="calc-rate" className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Illustrative Interest Rate (% p.a.)
                    </label>
                    <input
                      id="calc-rate"
                      type="number"
                      step={0.05}
                      min={1}
                      max={15}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Math.max(0.5, Number(e.target.value)))}
                      className="w-full rounded-lg border border-white/15 bg-obsidian px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="calc-term" className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Loan Term (Years)
                    </label>
                    <input
                      id="calc-term"
                      type="number"
                      min={1}
                      max={30}
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Math.min(30, Math.max(1, Number(e.target.value))))}
                      className="w-full rounded-lg border border-white/15 bg-obsidian px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>
                </div>

                {activeTab === 'repayment' && (
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">
                      Repayment Frequency
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(['monthly', 'fortnightly', 'weekly'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFreq(f)}
                          className={`px-4 py-2 rounded-lg text-xs uppercase tracking-wider border ${
                            freq === f
                              ? 'border-gold bg-gold/15 text-gold font-semibold'
                              : 'border-white/15 text-neutral-300 hover:border-white/30'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'extra' && (
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <label htmlFor="calc-extra" className="text-neutral-300 font-medium">
                        Extra Monthly Contribution
                      </label>
                      <span className="text-gold font-semibold">{AUD.format(extraMonthly)} / mo</span>
                    </div>
                    <input
                      id="calc-extra"
                      type="range"
                      min={0}
                      max={5000}
                      step={50}
                      value={extraMonthly}
                      onChange={(e) => setExtraMonthly(Number(e.target.value))}
                      className="w-full accent-[#DEC936]"
                    />
                  </div>
                )}
              </>
            )}

            {activeTab === 'borrowing' && (
              <>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <label htmlFor="calc-income" className="text-neutral-300 font-medium">
                      Combined Gross Annual Income
                    </label>
                    <span className="text-gold font-semibold">{AUD.format(grossIncome)}</span>
                  </div>
                  <input
                    id="calc-income"
                    type="range"
                    min={40000}
                    max={500000}
                    step={5000}
                    value={grossIncome}
                    onChange={(e) => setGrossIncome(Number(e.target.value))}
                    className="w-full accent-[#DEC936]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="calc-expenses" className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Monthly Living Expenses (AUD)
                    </label>
                    <input
                      id="calc-expenses"
                      type="number"
                      min={1000}
                      step={100}
                      value={monthlyExpenses}
                      onChange={(e) => setMonthlyExpenses(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-white/15 bg-obsidian px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="calc-debts" className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Other Monthly Commitments (AUD)
                    </label>
                    <input
                      id="calc-debts"
                      type="number"
                      min={0}
                      step={50}
                      value={otherDebtsMonthly}
                      onChange={(e) => setOtherDebtsMonthly(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-white/15 bg-obsidian px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'reverse' && (
              <>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <label htmlFor="calc-homeval" className="text-neutral-300 font-medium">
                      Estimated Property Value
                    </label>
                    <span className="text-gold font-semibold">{AUD.format(homeValue)}</span>
                  </div>
                  <input
                    id="calc-homeval"
                    type="range"
                    min={400000}
                    max={3000000}
                    step={25000}
                    value={homeValue}
                    onChange={(e) => setHomeValue(Number(e.target.value))}
                    className="w-full accent-[#DEC936]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="calc-age" className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Youngest Borrower Age
                    </label>
                    <input
                      id="calc-age"
                      type="number"
                      min={60}
                      max={95}
                      value={borrowerAge}
                      onChange={(e) => setBorrowerAge(Math.min(95, Math.max(60, Number(e.target.value))))}
                      className="w-full rounded-lg border border-white/15 bg-obsidian px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="calc-revrate" className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Illustrative Rate (% p.a.)
                    </label>
                    <input
                      id="calc-revrate"
                      type="number"
                      step={0.1}
                      min={3}
                      max={14}
                      value={reverseRate}
                      onChange={(e) => setReverseRate(Math.max(1, Number(e.target.value)))}
                      className="w-full rounded-lg border border-white/15 bg-obsidian px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="calc-revyears" className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Projection Years
                    </label>
                    <input
                      id="calc-revyears"
                      type="number"
                      min={1}
                      max={25}
                      value={reverseYears}
                      onChange={(e) => setReverseYears(Math.min(25, Math.max(1, Number(e.target.value))))}
                      className="w-full rounded-lg border border-white/15 bg-obsidian px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Results Summary Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-gold/30 bg-obsidian p-6 sm:p-8 space-y-6">
            {activeTab === 'repayment' && (
              <>
                <span className="eyebrow-label text-gold block">Illustrative Repayment</span>
                <div>
                  <p className="text-4xl font-semibold text-white">{AUD.format(repaymentResult.periodic)}</p>
                  <p className="text-xs uppercase tracking-wider text-neutral-400 mt-1">
                    Estimated {freq} principal & interest repayment
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm">
                  <div>
                    <p className="text-neutral-400 text-xs">Total Interest</p>
                    <p className="text-white font-semibold mt-0.5">{AUD.format(repaymentResult.totalInterest)}</p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-xs">Total Repayable</p>
                    <p className="text-white font-semibold mt-0.5">{AUD.format(repaymentResult.totalPayable)}</p>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'extra' && (
              <>
                <span className="eyebrow-label text-gold block">Extra Repayment Impact</span>
                <div>
                  <p className="text-4xl font-semibold text-gold">{AUD.format(extraResult.interestSaved)}</p>
                  <p className="text-xs uppercase tracking-wider text-neutral-400 mt-1">
                    Estimated interest saved over loan life
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm">
                  <div>
                    <p className="text-neutral-400 text-xs">Time Saved</p>
                    <p className="text-white font-semibold mt-0.5">
                      {Math.floor(extraResult.monthsSaved / 12)}y {extraResult.monthsSaved % 12}m
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-xs">Revised Payoff Term</p>
                    <p className="text-white font-semibold mt-0.5">
                      {extraResult.newYears}y {extraResult.newRemMonths}m
                    </p>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'borrowing' && (
              <>
                <span className="eyebrow-label text-gold block">Indicative Borrowing Estimate</span>
                <div>
                  <p className="text-4xl font-semibold text-white">{AUD.format(borrowingResult.indicativeMax)}</p>
                  <p className="text-xs uppercase tracking-wider text-neutral-400 mt-1">
                    Illustrative maximum (using +3.0% assessment buffer)
                  </p>
                </div>
                <p className="text-xs text-neutral-400 pt-4 border-t border-white/10 leading-relaxed">
                  Lenders apply different HEM benchmarks, tax tables and income shading rules. Request a multi-lender
                  borrowing assessment across our 30+ lending institutions for accurate numbers.
                </p>
              </>
            )}

            {activeTab === 'reverse' && (
              <>
                <span className="eyebrow-label text-gold block">Illustrative Equity Release</span>
                <div>
                  <p className="text-4xl font-semibold text-white">{AUD.format(reverseResult.maxInitialAdvance)}</p>
                  <p className="text-xs uppercase tracking-wider text-neutral-400 mt-1">
                    Indicative limit (~{reverseResult.agePct}% LVR at age {borrowerAge})
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 text-sm">
                  <p className="text-neutral-400 text-xs">
                    Illustrative Compounded Balance After {reverseYears} Years
                  </p>
                  <p className="text-white font-semibold mt-0.5">{AUD.format(reverseResult.projectedBalance)}</p>
                </div>
              </>
            )}

            <div className="pt-4 border-t border-white/10 space-y-4">
              <p className="text-[11px] text-neutral-400 leading-relaxed">{VERBATIM_COPY.disclaimer}</p>
              <ActionButton to="/contact-us/" variant="gold" size="sm" className="w-full">
                Discuss Accurate Figures With Jay
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
