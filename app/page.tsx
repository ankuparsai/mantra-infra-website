"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

export default function MantraInfraPremiumWebsite() {
  const [plotSize, setPlotSize] = useState(1150);
  const [plotRate, setPlotRate] = useState(2800);
  const [bankFundingPercent, setBankFundingPercent] = useState(80);
  const [otherCharges, setOtherCharges] = useState(150000);
  const [interestRate, setInterestRate] = useState(9);
  const [loanTenure, setLoanTenure] = useState(20);
  const [holdingYears, setHoldingYears] = useState(5);
  const [exitRate, setExitRate] = useState(6400);

  const propertyValue = plotSize * plotRate;

  const loanAmount =
    propertyValue * (bankFundingPercent / 100);

  const calculatedDownPayment =
    propertyValue - loanAmount;

  const [manualDownPayment, setManualDownPayment] = useState(false);

  const [downPayment, setDownPayment] = useState(
    calculatedDownPayment
  );

  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = loanTenure * 12;
  const holdingMonths = holdingYears * 12;

  const emi =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const totalEmiPaid = emi * holdingMonths;

  const outstandingLoan =
    loanAmount *
    ((Math.pow(1 + monthlyRate, totalMonths) -
      Math.pow(1 + monthlyRate, holdingMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1));

  const totalCashInvested =
    downPayment + otherCharges + totalEmiPaid;

  const exitPropertyValue = plotSize * exitRate;

  const netAmountInHand =
    exitPropertyValue - outstandingLoan;

  const finalNetProfit =
    netAmountInHand - totalCashInvested;

  const roi =
    (finalNetProfit / totalCashInvested) * 100;

  const profitPerEmi = finalNetProfit / holdingMonths;

  const impactPer100 = plotSize * 100;

  const growthData = [
    {
      year: "Today",
      value: propertyValue,
    },
    {
      year: "Year 1",
      value: propertyValue * 1.2,
    },
    {
      year: "Year 2",
      value: propertyValue * 1.45,
    },
    {
      year: "Year 3",
      value: propertyValue * 1.7,
    },
    {
      year: "Year 4",
      value: propertyValue * 1.95,
    },
    {
      year: "Year 5",
      value: exitPropertyValue,
    },
  ];

  const comparisonData = [
    {
      name: "FD",
      invested: totalCashInvested,
      value: totalCashInvested * 1.37,
      profit: totalCashInvested * 0.37,
    },
    {
      name: "Mutual Fund",
      invested: totalCashInvested,
      value: totalCashInvested * 1.75,
      profit: totalCashInvested * 0.75,
    },
    {
      name: "Equity",
      invested: totalCashInvested,
      value: totalCashInvested * 2,
      profit: totalCashInvested,
    },
    {
      name: "Mantra Model",
      invested: totalCashInvested,
      value: netAmountInHand,
      profit: finalNetProfit,
    },
  ];

  return (
    <main className="bg-[#efefef] text-[#1c1c1c] min-h-screen font-[Inter]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ef] to-[#ece4d5] py-28 lg:py-40 px-6 lg:px-16">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#c79b63,transparent_35%)]" />

        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex px-5 py-2 rounded-full border border-[#c79b63]/30 bg-white/50 backdrop-blur-xl text-[#a57a2d] tracking-[0.25em] uppercase text-xs">
                Smart Wealth Through Land
              </div>

              <h1 className="mt-8 text-6xl lg:text-8xl font-semibold leading-[1.05] text-[#8b6a42] font-serif">
                What If Your Monthly EMI Could Create ₹50L+ Future Wealth?
              </h1>

              <p className="mt-8 text-xl leading-10 max-w-2xl text-[#3f3f3f]">
                Build long-term equity through strategic land ownership and smart leverage.
              </p>

              <div className="mt-12 flex flex-wrap gap-5">
                <button className="bg-[#c79b63] hover:bg-[#b38750] transition-all text-white px-10 py-5 rounded-2xl shadow-2xl text-lg">
                  Calculate Future Wealth
                </button>

                <button className="bg-white/50 backdrop-blur-xl border border-[#d8c4a7] px-10 py-5 rounded-2xl text-lg text-[#8b6a42]">
                  Explore Project
                </button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="rounded-[40px] border border-white/50 bg-white/50 backdrop-blur-2xl p-10 shadow-[0_40px_120px_rgba(0,0,0,0.08)]"
          >
            <div className="flex justify-between items-center border-b border-[#e7dac5] pb-6">
              <div>
                <p className="uppercase tracking-[0.3em] text-xs text-[#a57a2d]">
                  Wealth Projection
                </p>

                <h2 className="text-4xl mt-3 font-serif text-[#8b6a42]">
                  EMI → Future Wealth
                </h2>
              </div>

              <div className="text-right">
                <p className="text-sm text-[#7a7a7a]">
                  Potential ROI
                </p>

                <h3 className="text-5xl font-bold text-[#198754]">
                  {roi.toFixed(0)}%
                </h3>
              </div>
            </div>

            <div className="space-y-8 mt-10">
              <WealthRow
                emi="₹18,000 EMI"
                corpus="₹32 Lakh"
              />

              <WealthRow
                emi="₹27,000 EMI"
                corpus="₹55 Lakh"
              />

              <WealthRow
                emi="₹45,000 EMI"
                corpus="₹1.1 Crore"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <SectionCard title="Why Invest in Land">
        <BulletPoint text="Land never depreciates — unlike apartments, land does not age or lose value." />
        <BulletPoint text="No operational risk — zero maintenance, no tenants, no vacancy exposure." />
        <BulletPoint text="Permanent scarcity — supply is fixed while demand rises with urban growth." />
        <BulletPoint text="Infrastructure directly reflects in value — roads and ring roads translate into appreciation." />
        <BulletPoint text="Best asset for leverage — control a large asset with limited upfront capital." />
        <BulletPoint text="Long-term inflation hedge — historically preserves and grows wealth." />
      </SectionCard>

      <SectionCard title="Why Mantra Infra">
        <BulletPoint text="Location-first philosophy — future growth corridors identified before pricing." />
        <BulletPoint text="Clear titles & documentation — legally verifiable ownership." />
        <BulletPoint text="High appreciation potential through strategic infrastructure positioning." />
        <BulletPoint text="Investor-focused wealth creation structure." />
      </SectionCard>

      <SectionCard title="Location USP">
        <BulletPoint text="Prime frontage on 6-lane Khandwa Road, Indore." />
        <BulletPoint text="Influence zone of upcoming Greater Ring Road." />
        <BulletPoint text="Excellent connectivity to IT parks & commercial hubs." />
        <BulletPoint text="Early-stage entry advantage before full urban expansion." />
        <BulletPoint text="High future residential & commercial demand." />
      </SectionCard>

      <section className="max-w-7xl mx-auto px-6 lg:px-0 py-10">
        <div className="bg-[#f8f7f3] rounded-[28px] p-10 shadow-sm border border-[#e5dfd4]">
          <h2 className="text-5xl font-serif text-[#9d741b] leading-tight">
            Property Snapshot & Own Contribution
          </h2>

          <div className="grid lg:grid-cols-2 gap-16 mt-14">
            <div className="space-y-6">
              <Input label="Plot Size (sq.ft)" value={plotSize} setValue={setPlotSize} />
              <Input label="Purchase Rate / sq.ft" value={plotRate} setValue={setPlotRate} />
              <Input
                label="Bank Funding %"
                value={bankFundingPercent}
                setValue={(value: number) => {
                  setBankFundingPercent(value);

                  if (!manualDownPayment) {
                    const updatedLoanAmount =
                      propertyValue * (value / 100);

                    setDownPayment(
                      propertyValue - updatedLoanAmount
                    );
                  }
                }}
              />

              <div>
                <Input
                  label="Down Payment"
                  value={downPayment}
                  setValue={(value: number) => {
                    setManualDownPayment(true);
                    setDownPayment(value);
                  }}
                />

                <button
                  onClick={() => {
                    setManualDownPayment(false);
                    setDownPayment(calculatedDownPayment);
                  }}
                  className="mt-3 text-sm text-[#9d741b] underline"
                >
                  Reset to Auto Calculation
                </button>
              </div>
              <Input label="Other Charges" value={otherCharges} setValue={setOtherCharges} />
              <Input label="Interest Rate %" value={interestRate} setValue={setInterestRate} />
              <Input label="Loan Tenure (Years)" value={loanTenure} setValue={setLoanTenure} />
              <Input label="Foreclosed In (Years)" value={holdingYears} setValue={setHoldingYears} />
            </div>

            <div className="space-y-3 text-lg">
              <DataRow title="Total Property Value" value={formatLakhs(propertyValue)} highlight />
              <DataRow title="Bank Funding Amount" value={formatLakhs(loanAmount)} />
              <DataRow title="Down Payment" value={formatLakhs(downPayment)} />
              <DataRow title="Other Charges" value={formatLakhs(otherCharges)} />
              <DataRow title={`Monthly EMI (${loanTenure} years @ ${interestRate}% p.a.)`} value={formatCurrency(emi)} />
              <DataRow title={`EMIs Paid in ${holdingYears} Years`} value={formatLakhs(totalEmiPaid)} />
              <DataRow title="Total Cash Invested" value={formatLakhs(totalCashInvested)} highlight />
              <DataRow title={`Outstanding Loan After ${holdingYears} Years`} value={formatLakhs(outstandingLoan)} />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-0 py-10">
        <div className="bg-[#f8f7f3] rounded-[28px] p-10 shadow-sm border border-[#e5dfd4]">
          <h2 className="text-5xl font-serif text-[#9d741b] leading-tight">
            After {holdingYears} Years — Leveraged Wealth Outcome
          </h2>

          <div className="mt-10">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-semibold">
                Exit Price: ₹{exitRate} / sq.ft
              </span>
            </div>

            <input
              type="range"
              min={3000}
              max={10000}
              step={50}
              value={exitRate}
              onChange={(e) => setExitRate(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mt-12">
            <SummaryCard title="Exit Property Value" value={formatLakhs(exitPropertyValue)} />
            <SummaryCard title="Net Amount In Hand" value={formatLakhs(netAmountInHand)} />
            <SummaryCard title="Net Profit" value={formatLakhs(finalNetProfit)} green />
          </div>

          <div className="mt-14 rounded-[24px] overflow-hidden border border-[#e5dfd4]">
            <table className="w-full">
              <thead className="bg-[#e8e4d8]">
                <tr>
                  <th className="text-left p-5 text-xl">Description</th>
                  <th className="text-right p-5 text-xl">Amount</th>
                </tr>
              </thead>

              <tbody className="bg-[#f8f7f3]">
                <TableRow title="Exit Property Value (Gross)" value={formatLakhs(exitPropertyValue)} />
                <TableRow title="Less: Outstanding Loan" value={formatLakhs(outstandingLoan)} />
                <TableRow title="Net Amount Received In Hand" value={formatLakhs(netAmountInHand)} highlight />
                <TableRow title="Less: Total Cash Invested" value={formatLakhs(totalCashInvested)} />
                <TableRow title="Final Net Profit" value={formatLakhs(finalNetProfit)} highlight />
              </tbody>
            </table>
          </div>

          <div className="mt-10 bg-[#ece7dd] rounded-[22px] p-8 text-xl leading-10">
            <p>
              <strong>Net ROI:</strong> {roi.toFixed(0)}% &nbsp;&nbsp; | &nbsp;&nbsp;
              <strong>Profit per EMI:</strong> {formatCurrency(profitPerEmi)}
            </p>

            <p className="mt-4">
              <strong>₹100 / sq.ft Impact:</strong> Every ₹100 increase in exit price adds approximately <strong>{formatLakhs(impactPer100)}</strong> directly to your final net profit.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-0 py-10">
        <div className="bg-[#f8f7f3] rounded-[28px] p-10 shadow-sm border border-[#e5dfd4]">
          <h2 className="text-5xl font-serif text-[#9d741b] leading-tight">
            Comparison with Other Investment Options ({holdingYears} Years)
          </h2>

          <div className="overflow-x-auto mt-12 rounded-[24px] overflow-hidden border border-[#e5dfd4]">
            <table className="w-full">
              <thead className="bg-[#e8e4d8] text-left">
                <tr>
                  <th className="p-5 text-xl">Investment</th>
                  <th className="p-5 text-xl">Invested</th>
                  <th className="p-5 text-xl">Value</th>
                  <th className="p-5 text-xl">Profit</th>
                </tr>
              </thead>

              <tbody>
                {comparisonData.map((item) => (
                  <tr
                    key={item.name}
                    className={item.name === "Mantra Model" ? "bg-[#e8e4d8] font-semibold" : "bg-[#f8f7f3]"}
                  >
                    <td className="p-5 text-xl">
                      {item.name}
                    </td>

                    <td className="p-5 text-xl">
                      {formatLakhs(item.invested)}
                    </td>

                    <td className="p-5 text-xl">
                      {formatLakhs(item.value)}
                    </td>

                    <td className="p-5 text-xl text-[#198754] font-bold">
                      {formatLakhs(item.profit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 h-[400px] bg-white rounded-[28px] p-6 border border-[#e5dfd4]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c79b63" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#c79b63" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#c79b63"
                  fillOpacity={1}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </main>
  );
}

function SectionCard({ title, children }: any) {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-0 py-10">
      <div className="bg-[#f8f7f3] rounded-[28px] p-10 shadow-sm border border-[#e5dfd4]">
        <h2 className="text-5xl font-serif text-[#9d741b] leading-tight">
          {title}
        </h2>

        <div className="mt-10 space-y-4 text-xl leading-10">
          {children}
        </div>
      </div>
    </section>
  );
}

function BulletPoint({ text }: any) {
  return (
    <div className="flex gap-4">
      <span>•</span>
      <p>{text}</p>
    </div>
  );
}

function WealthRow({ emi, corpus }: any) {
  return (
    <div className="flex justify-between items-center border-b border-[#eadbc7] pb-6">
      <span className="text-2xl text-[#4a4a4a]">
        {emi}
      </span>

      <span className="text-4xl font-bold text-[#198754]">
        {corpus}
      </span>
    </div>
  );
}

function Input({ label, value, setValue }: any) {
  return (
    <div>
      <label className="block mb-3 text-lg text-[#4a4a4a]">
        {label}
      </label>

      <input
        type="number"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full rounded-2xl border border-[#e5dfd4] px-6 py-5 bg-white outline-none text-lg appearance-none [-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  );
}

function DataRow({ title, value, highlight }: any) {
  return (
    <div className={`flex justify-between items-center px-5 py-5 border-b border-[#e5dfd4] ${highlight ? "bg-[#ece7dd] rounded-xl border-none" : ""}`}>
      <span className="text-xl">
        {title}
      </span>

      <span className="text-2xl font-semibold">
        {value}
      </span>
    </div>
  );
}

function SummaryCard({ title, value, green }: any) {
  return (
    <div className="bg-[#f2efe8] rounded-[22px] p-10 text-center">
      <p className="text-xl text-[#5d5d5d]">
        {title}
      </p>

      <h3 className={`mt-5 text-5xl font-bold ${green ? "text-[#198754]" : "text-[#198754]"}`}>
        {value}
      </h3>
    </div>
  );
}

function TableRow({ title, value, highlight }: any) {
  return (
    <tr className={highlight ? "bg-[#ece7dd] font-semibold" : ""}>
      <td className="p-5 text-xl">
        {title}
      </td>

      <td className="p-5 text-right text-xl">
        {value}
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