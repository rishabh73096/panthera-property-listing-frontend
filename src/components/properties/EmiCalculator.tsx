'use client';

import { useMemo, useState } from 'react';
import { formatCompactINR, formatINR } from '@/utils/formatters';

interface EmiCalculatorProps {
  propertyPrice: number;
}

export default function EmiCalculator({ propertyPrice }: EmiCalculatorProps) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const calculation = useMemo(() => {
    const safePrice = Math.max(0, propertyPrice);
    const downPayment = Math.round((safePrice * downPaymentPercent) / 100);
    const principal = Math.max(0, safePrice - downPayment);
    const months = tenureYears * 12;
    const monthlyRate = interestRate / 12 / 100;

    let monthlyEmi = 0;
    if (principal > 0 && months > 0) {
      if (monthlyRate === 0) {
        monthlyEmi = principal / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);
        monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
      }
    }

    const totalPayable = monthlyEmi * months;
    const totalInterest = Math.max(0, totalPayable - principal);
    const principalShare =
      totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 100;

    return {
      downPayment,
      principal,
      monthlyEmi: Math.round(monthlyEmi),
      totalInterest: Math.round(totalInterest),
      totalPayable: Math.round(totalPayable),
      principalShare,
    };
  }, [propertyPrice, downPaymentPercent, interestRate, tenureYears]);

  return (
    <section
      aria-label="Home loan EMI calculator"
      className="rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#1a1a18] sm:text-lg">
            Monthly EMI Calculator
          </h2>
          <p className="mt-0.5 text-xs text-[#6e6d68]">
            Adjust down payment, interest rate, and tenure to estimate monthly
            payments.
          </p>
        </div>
        <span className="rounded-full border border-[#d4ddd2] bg-[#eef3ee] px-3 py-1 text-xs font-semibold text-[#14532d]">
          Property Price: {formatCompactINR(propertyPrice)}
        </span>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#3a3935]">
              <label htmlFor="emi-down-payment">Down Payment</label>
              <span className="text-[#b56b45]">
                {downPaymentPercent}% ({formatCompactINR(calculation.downPayment)})
              </span>
            </div>
            <input
              id="emi-down-payment"
              type="range"
              min={10}
              max={70}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#eae6dd] accent-[#b56b45]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#3a3935]">
              <label htmlFor="emi-interest-rate">Interest Rate (p.a.)</label>
              <span className="text-[#b56b45]">{interestRate.toFixed(1)}%</span>
            </div>
            <input
              id="emi-interest-rate"
              type="range"
              min={6.5}
              max={12}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#eae6dd] accent-[#b56b45]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#3a3935]">
              <label htmlFor="emi-tenure-years">Loan Tenure</label>
              <span className="text-[#b56b45]">{tenureYears} Years</span>
            </div>
            <input
              id="emi-tenure-years"
              type="range"
              min={5}
              max={30}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#eae6dd] accent-[#b56b45]"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-[#e6e2da] bg-[#faf9f6] p-5">
          <p className="text-xs font-medium tracking-wider text-[#6e6d68] uppercase">
            Estimated Monthly EMI
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-[#1a1a18] sm:text-3xl">
            {formatINR(calculation.monthlyEmi)}
            <span className="text-xs font-normal text-[#6e6d68]"> / month</span>
          </p>

          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#e6e2da]">
            <div
              className="h-full bg-[#b56b45] transition-all duration-200"
              style={{ width: `${calculation.principalShare}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-[#6e6d68]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#b56b45]" />
              Principal ({calculation.principalShare}%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#e6e2da]" />
              Interest ({100 - calculation.principalShare}%)
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#e6e2da] pt-4 text-xs">
            <div>
              <dt className="text-[#6e6d68]">Loan Amount</dt>
              <dd className="mt-0.5 font-semibold text-[#1a1a18]">
                {formatCompactINR(calculation.principal)}
              </dd>
            </div>
            <div>
              <dt className="text-[#6e6d68]">Total Interest</dt>
              <dd className="mt-0.5 font-semibold text-[#1a1a18]">
                {formatCompactINR(calculation.totalInterest)}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[#6e6d68]">Total Amount Payable</dt>
              <dd className="mt-0.5 font-semibold text-[#1a1a18]">
                {formatINR(calculation.totalPayable)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
