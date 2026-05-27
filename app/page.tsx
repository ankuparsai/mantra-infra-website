"use client";

import { useState } from "react";

export default function Home() {
  const [plotSize, setPlotSize] = useState(1150);
  const [plotRate, setPlotRate] = useState(2800);
  const [bankFunding, setBankFunding] = useState(80);
  const [interestRate, setInterestRate] = useState(9);
  const [loanTenure, setLoanTenure] = useState(20);
  const [holdingYears, setHoldingYears] = useState(5);
  const [otherCharges, setOtherCharges] = useState(150000);
  const [exitRate, setExitRate] = useState(6400);

  const propertyValue = plotSize * plotRate;

  const loanAmount =
    propertyValue * (bankFunding / 100);

  const downPayment =
    propertyValue - loanAmount;

  const monthlyRate =
    interestRate / 12 / 100;

  const totalMonths =
    loanTenure * 12;

  const holdingMonths =
    holdingYears * 12;

  const emi =
    (loanAmount *
      monthlyRate *
      Math.pow(1 + monthlyRate, totalMonths)) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const totalEmiPaid =
    emi * holdingMonths;

  const outstandingLoan =
    loanAmount *
    ((Math.pow(1 + monthlyRate, totalMonths) -
      Math.pow(1 + monthlyRate, holdingMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1));

  const totalCashInvested =
    downPayment +
    otherCharges +
    totalEmiPaid;

  const exitPropertyValue =
    plotSize * exitRate;

  const netAmountInHand =
    exitPropertyValue - outstandingLoan;

  const finalProfit =
    netAmountInHand - totalCashInvested;

  const roi =
    totalCashInvested > 0
      ? (finalProfit / totalCashInvested) * 100
      : 0;

  return (
    <main className="bg-[#f6f2ea] min-h-screen overflow-x-hidden">

      {/* HERO */}

      <section className="px-4 lg:px-16 py-14 lg:py-24">

        <div className="max-w-7xl mx-auto">

          <div className="bg-white rounded-[30px] p-6 lg:p-14 border border-[#eadfcd] shadow-sm">

            <div className="inline-flex px-4 py-2 rounded-full bg-[#f3eadb] text-[#9d741b] uppercase tracking-[0.2em] text-xs font-medium">
              Mantra Infra
            </div>

            <h1 className="mt-6 text-4xl lg:text-7xl leading-tight font-serif text-[#6f4f2d]">
              Convert EMIs Into Future Wealth
            </h1>

            <p className="mt-6 text-lg leading-8 max-w-3xl text-[#2b2b2b]">
              Strategic land investment model designed to create leveraged wealth through smart ownership and future appreciation.
            </p>

            <a
              href="#calculator"
              className="inline-block mt-10 bg-[#c79b63] hover:bg-[#b38750] transition-all text-white px-8 py-4 rounded-2xl text-lg font-medium shadow-lg"
            >
              Calculate Future Wealth
            </a>

          </div>

        </div>

      </section>

      {/* WHY LAND */}

      <Section title="Why Invest in Land">

        <Point text="Land never depreciates" />
        <Point text="Zero maintenance cost" />
        <Point text="Permanent scarcity" />
        <Point text="Infrastructure boosts appreciation" />
        <Point text="Strong leverage opportunity" />
        <Point text="Long-term inflation hedge" />

      </Section>

      {/* WHY MANTRA */}

      <Section title="Why Mantra Infra">

        <Point text="Strategic future growth corridors" />
        <Point text="Location-first investment philosophy" />
        <Point text="Investor-focused acquisition model" />
        <Point text="Clear documentation & legal process" />

      </Section>

      {/* LOCATION */}

      <Section title="Location USP">

        <Point text="6-Lane Khandwa Road frontage" />
        <Point text="Greater Ring Road influence zone" />
        <Point text="IT & commercial connectivity" />
        <Point text="High future appreciation corridor" />
        <Point text="Early-stage entry advantage" />

      </Section>

      {/* CALCULATOR */}

      <section
        id="calculator"
        className="px-4 lg:px-16 py-8"
      >

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* INPUTS */}

          <div className="bg-white rounded-[30px] p-6 lg:p-10 border border-[#eadfcd]">

            <h2 className="text-3xl lg:text-5xl font-serif text-[#9d741b]">
              Property Snapshot
            </h2>

            <div className="space-y-5 mt-10">

              <Input
                label="Plot Size (sq.ft)"
                value={plotSize}
                setValue={setPlotSize}
              />

              <Input
                label="Purchase Rate / sq.ft"
                value={plotRate}
                setValue={setPlotRate}
              />

              <Input
                label="Bank Funding %"
                value={bankFunding}
                setValue={setBankFunding}
              />

              <Input
                label="Interest Rate %"
                value={interestRate}
                setValue={setInterestRate}
              />

              <Input
                label="Loan Tenure (Years)"
                value={loanTenure}
                setValue={setLoanTenure}
              />

              <Input
                label="Foreclosed In (Years)"
                value={holdingYears}
                setValue={setHoldingYears}
              />

              <Input
                label="Other Charges"
                value={otherCharges}
                setValue={setOtherCharges}
              />

            </div>

          </div>

          {/* FUTURE WEALTH */}

          <div className="bg-[#c79b63] rounded-[30px] p-6 lg:p-10 text-white shadow-lg">

            <p className="uppercase tracking-[0.2em] text-sm text-white/80">
              Future Wealth Projection
            </p>

            <h2 className="mt-5 text-4xl lg:text-6xl font-serif leading-tight">
              EMI → Wealth
            </h2>

            <div className="space-y-5 mt-10">

              <Projection
                title="Property Value"
                value={formatLakhs(propertyValue)}
              />

              <Projection
                title="Loan Amount"
                value={formatLakhs(loanAmount)}
              />

              <Projection
                title="Monthly EMI"
                value={formatCurrency(emi)}
              />

              <Projection
                title="Total Cash Invested"
                value={formatLakhs(totalCashInvested)}
              />

              <Projection
                title="Net Amount In Hand"
                value={formatLakhs(netAmountInHand)}
              />

              <Projection
                title="Final Profit"
                value={formatLakhs(finalProfit)}
              />

              <Projection
                title="ROI"
                value={`${roi.toFixed(0)}%`}
              />

            </div>

          </div>

        </div>

      </section>

      {/* EXIT */}

      <section className="px-4 lg:px-16 py-8">

        <div className="max-w-7xl mx-auto bg-white rounded-[30px] p-6 lg:p-10 border border-[#eadfcd]">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

            <h2 className="text-3xl lg:text-5xl font-serif text-[#9d741b]">
              After {holdingYears} Years
            </h2>

            <div className="text-xl font-semibold text-[#6f4f2d]">
              Exit Price: ₹{exitRate} / sq.ft
            </div>

          </div>

          <input
            type="range"
            min={3000}
            max={10000}
            step={50}
            value={exitRate}
            onChange={(e) =>
              setExitRate(Number(e.target.value))
            }
            className="w-full mt-8"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-10">

            <Card
              title="Exit Property Value"
              value={formatLakhs(exitPropertyValue)}
            />

            <Card
              title="Net Amount In Hand"
              value={formatLakhs(netAmountInHand)}
            />

            <Card
              title="Final Profit"
              value={formatLakhs(finalProfit)}
            />

          </div>

        </div>

      </section>

      {/* COMPARISON */}

      <section className="px-4 lg:px-16 py-8 pb-16">

        <div className="max-w-7xl mx-auto bg-white rounded-[30px] p-6 lg:p-10 border border-[#eadfcd]">

          <h2 className="text-3xl lg:text-5xl font-serif text-[#9d741b]">
            Investment Comparison
          </h2>

          <div className="overflow-x-auto mt-10">

            <table className="min-w-[700px] w-full">

              <thead className="bg-[#ece2d2]">

                <tr>

                  <th className="p-5 text-left text-[#2b2b2b]">
                    Investment
                  </th>

                  <th className="p-5 text-left text-[#2b2b2b]">
                    Invested
                  </th>

                  <th className="p-5 text-left text-[#2b2b2b]">
                    Final Value
                  </th>

                  <th className="p-5 text-left text-[#2b2b2b]">
                    Profit
                  </th>

                </tr>

              </thead>

              <tbody>

                <CompareRow
                  name="FD"
                  invested={formatLakhs(totalCashInvested)}
                  value={formatLakhs(totalCashInvested * 1.37)}
                  profit={formatLakhs(totalCashInvested * 0.37)}
                />

                <CompareRow
                  name="Mutual Fund"
                  invested={formatLakhs(totalCashInvested)}
                  value={formatLakhs(totalCashInvested * 1.75)}
                  profit={formatLakhs(totalCashInvested * 0.75)}
                />

                <CompareRow
                  name="Equity"
                  invested={formatLakhs(totalCashInvested)}
                  value={formatLakhs(totalCashInvested * 2)}
                  profit={formatLakhs(totalCashInvested)}
                />

                <CompareRow
                  highlight
                  name="Mantra Land Model"
                  invested={formatLakhs(totalCashInvested)}
                  value={formatLakhs(netAmountInHand)}
                  profit={formatLakhs(finalProfit)}
                />

              </tbody>

            </table>

          </div>

        </div>

      </section>

    </main>
  );
}

function Section({
  title,
  children,
}: any) {
  return (
    <section className="px-4 lg:px-16 py-6">

      <div className="max-w-7xl mx-auto bg-white rounded-[30px] p-6 lg:p-10 border border-[#eadfcd]">

        <h2 className="text-3xl lg:text-5xl font-serif text-[#9d741b]">
          {title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8">
          {children}
        </div>

      </div>

    </section>
  );
}

function Point({ text }: any) {
  return (
    <div className="bg-[#f7f2ea] rounded-2xl px-5 py-4 text-[#1f1f1f] font-medium">
      • {text}
    </div>
  );
}

function Projection({
  title,
  value,
}: any) {
  return (
    <div className="flex justify-between items-center border-b border-white/20 pb-4">

      <span className="text-lg">
        {title}
      </span>

      <span className="text-2xl font-bold">
        {value}
      </span>

    </div>
  );
}

function Input({
  label,
  value,
  setValue,
}: any) {
  return (
    <div>

      <label className="block mb-3 text-[#2b2b2b] font-medium">
        {label}
      </label>

      <input
        type="number"
        value={value}
        onChange={(e) =>
          setValue(Number(e.target.value))
        }
        className="w-full rounded-2xl border border-[#e5dfd4] px-5 py-4 outline-none text-[#1f1f1f] appearance-none"
      />

    </div>
  );
}

function Card({
  title,
  value,
}: any) {
  return (
    <div className="bg-[#f7f2ea] rounded-[24px] p-6">

      <p className="text-[#2c2c2c] font-medium">
        {title}
      </p>

      <h3 className="mt-4 text-3xl font-bold text-[#198754]">
        {value}
      </h3>

    </div>
  );
}

function CompareRow({
  name,
  invested,
  value,
  profit,
  highlight,
}: any) {
  return (
    <tr className={highlight ? "bg-[#f4ead8]" : ""}>

      <td className="p-5 font-semibold text-[#1f1f1f]">
        {name}
      </td>

      <td className="p-5 text-[#2b2b2b]">
        {invested}
      </td>

      <td className="p-5 text-[#2b2b2b]">
        {value}
      </td>

      <td className="p-5 text-[#198754] font-bold">
        {profit}
      </td>

    </tr>
  );
}

function formatLakhs(value: number) {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }

  return `₹${(value / 100000).toFixed(2)} L`;
}

function formatCurrency(value: number) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}