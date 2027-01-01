'use client';

import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '@/components/common/Button';
import { formatCompactINR, formatINR } from '@/utils/formatters';

interface EmiCalculatorProps {
  propertyPrice: number;
}

function calculateEmi(
  price: number,
  downPaymentPercent: number,
  interestRate: number,
  tenureYears: number
) {
  const safePrice = Math.max(0, Number.isFinite(price) ? price : 0);
  const safeDownPct = Math.min(90, Math.max(0, Number.isFinite(downPaymentPercent) ? downPaymentPercent : 0));
  const safeRate = Math.min(30, Math.max(0, Number.isFinite(interestRate) ? interestRate : 0));
  const safeYears = Math.min(40, Math.max(1, Number.isFinite(tenureYears) ? tenureYears : 1));

  const downPayment = Math.round((safePrice * safeDownPct) / 100);
  const principal = Math.max(0, safePrice - downPayment);
  const months = Math.round(safeYears * 12);
  const monthlyRate = safeRate / 12 / 100;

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
}

export default function EmiCalculator({ propertyPrice }: EmiCalculatorProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [customPrice, setCustomPrice] = useState(propertyPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  useEffect(() => {
    if (!modalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  const defaultSummary = useMemo(
    () => calculateEmi(propertyPrice, 20, 8.5, 20),
    [propertyPrice]
  );

  const calculation = useMemo(
    () =>
      calculateEmi(customPrice, downPaymentPercent, interestRate, tenureYears),
    [customPrice, downPaymentPercent, interestRate, tenureYears]
  );

  const handleOpenModal = () => {
    setCustomPrice(propertyPrice);
    setModalOpen(true);
  };

  const handleResetDefaults = () => {
    setCustomPrice(propertyPrice);
    setDownPaymentPercent(20);
    setInterestRate(8.5);
    setTenureYears(20);
  };

  return (
    <>
      <section
        aria-label="Home loan EMI preview"
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-6"
      >
        <div>
          <h2 className="text-base font-semibold text-[#1a1a18]">
            Monthly EMI Estimate
          </h2>
          <p className="mt-1 text-xs text-[#5a5954] sm:text-sm">
            Starting around{' '}
            <span className="font-semibold text-[#1a1a18]">
              {formatINR(defaultSummary.monthlyEmi)}/mo
            </span>{' '}
            (20% down · 8.5% p.a. · 20 yrs)
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={handleOpenModal}
        >
          Open EMI Calculator
        </Button>
      </section>

      {modalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="emi-modal-title"
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e6e2da] bg-[#faf9f6] p-4 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#e6e2da] pb-4">
                <div className="min-w-0">
                  <h2
                    id="emi-modal-title"
                    className="text-base font-semibold text-[#1a1a18] sm:text-lg"
                  >
                    Monthly EMI Calculator
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6e6d68]">
                    Enter values manually or adjust sliders to calculate your
                    monthly home loan EMI.
                  </p>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setModalOpen(false)}
                  className="shrink-0"
                >
                  Close
                </Button>
              </div>

              <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-start">
                <div className="min-w-0 space-y-4 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-5">
                  <div>
                    <label
                      htmlFor="emi-manual-price"
                      className="block text-xs font-semibold text-[#3a3935]"
                    >
                      Property Price (₹)
                    </label>
                    <input
                      id="emi-manual-price"
                      type="number"
                      min={0}
                      step={50000}
                      value={customPrice}
                      onChange={(e) =>
                        setCustomPrice(Math.max(0, Number(e.target.value) || 0))
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2 text-sm text-[#1a1a18] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="emi-manual-down"
                        className="text-xs font-semibold text-[#3a3935]"
                      >
                        Down Payment (%)
                      </label>
                      <span className="text-xs font-medium text-[#6e6d68]">
                        {formatCompactINR(calculation.downPayment)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2.5 sm:gap-3">
                      <input
                        id="emi-manual-down"
                        type="number"
                        min={0}
                        max={90}
                        step={1}
                        value={downPaymentPercent}
                        onChange={(e) =>
                          setDownPaymentPercent(
                            Math.min(90, Math.max(0, Number(e.target.value) || 0))
                          )
                        }
                        className="w-[70px] shrink-0 rounded-xl border border-[#dedad0] bg-white px-2.5 py-1.5 text-sm text-[#1a1a18] focus:border-[#b56b45] focus:outline-none sm:w-20"
                      />
                      <input
                        type="range"
                        aria-label="Down payment percentage slider"
                        min={0}
                        max={80}
                        step={5}
                        value={Math.min(80, downPaymentPercent)}
                        onChange={(e) =>
                          setDownPaymentPercent(Number(e.target.value))
                        }
                        className="h-2 min-w-0 flex-1 cursor-pointer appearance-none rounded-lg bg-[#eae6dd] accent-[#b56b45]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="emi-manual-rate"
                      className="block text-xs font-semibold text-[#3a3935]"
                    >
                      Interest Rate (% p.a.)
                    </label>
                    <div className="mt-1.5 flex items-center gap-2.5 sm:gap-3">
                      <input
                        id="emi-manual-rate"
                        type="number"
                        min={0}
                        max={25}
                        step={0.1}
                        value={interestRate}
                        onChange={(e) =>
                          setInterestRate(
                            Math.min(25, Math.max(0, Number(e.target.value) || 0))
                          )
                        }
                        className="w-[70px] shrink-0 rounded-xl border border-[#dedad0] bg-white px-2.5 py-1.5 text-sm text-[#1a1a18] focus:border-[#b56b45] focus:outline-none sm:w-20"
                      />
                      <input
                        type="range"
                        aria-label="Interest rate slider"
                        min={6}
                        max={15}
                        step={0.1}
                        value={Math.min(15, Math.max(6, interestRate))}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="h-2 min-w-0 flex-1 cursor-pointer appearance-none rounded-lg bg-[#eae6dd] accent-[#b56b45]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="emi-manual-tenure"
                      className="block text-xs font-semibold text-[#3a3935]"
                    >
                      Loan Tenure (Years)
                    </label>
                    <div className="mt-1.5 flex items-center gap-2.5 sm:gap-3">
                      <input
                        id="emi-manual-tenure"
                        type="number"
                        min={1}
                        max={40}
                        step={1}
                        value={tenureYears}
                        onChange={(e) =>
                          setTenureYears(
                            Math.min(40, Math.max(1, Number(e.target.value) || 1))
                          )
                        }
                        className="w-[70px] shrink-0 rounded-xl border border-[#dedad0] bg-white px-2.5 py-1.5 text-sm text-[#1a1a18] focus:border-[#b56b45] focus:outline-none sm:w-20"
                      />
                      <input
                        type="range"
                        aria-label="Loan tenure slider"
                        min={5}
                        max={30}
                        step={1}
                        value={Math.min(30, Math.max(5, tenureYears))}
                        onChange={(e) => setTenureYears(Number(e.target.value))}
                        className="h-2 min-w-0 flex-1 cursor-pointer appearance-none rounded-lg bg-[#eae6dd] accent-[#b56b45]"
                      />
                    </div>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={handleResetDefaults}
                      className="cursor-pointer text-xs font-semibold text-[#b56b45] hover:underline"
                    >
                      Reset to Listing Price
                    </button>
                  </div>
                </div>

                <div className="min-w-0 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-5">
                  <p className="text-xs font-medium tracking-wider text-[#6e6d68] uppercase">
                    Estimated Monthly EMI
                  </p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight break-words text-[#1a1a18] sm:text-3xl">
                    {formatINR(calculation.monthlyEmi)}
                    <span className="text-xs font-normal text-[#6e6d68]">
                      {' '}
                      / month
                    </span>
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
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
