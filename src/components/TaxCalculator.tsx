import { NumericFormat } from 'react-number-format';
import React, { useState, useEffect } from 'react';
import { Wallet, Coins, User, TrendingDown } from 'lucide-react';

// ... (interface TaxResult เหมือนเดิม) ...
interface TaxResult {
    totalIncome: number;
    deduction: number;
    allowance: number;
    netIncome: number;
    taxPayable: number;
}

const TaxCalculator: React.FC = () => {

  const [income, setIncome] = useState<string>('');
  
  // ... (Logic useState result เหมือนเดิม) ...
  const [result, setResult] = useState<TaxResult>({
    totalIncome: 0,
    deduction: 0,
    allowance: 60000,
    netIncome: 0,
    taxPayable: 0
  });

  // ... (Logic calculateTaxStep เหมือนเดิมเป๊ะ) ...
  const calculateTaxStep = (netIncome: number): number => {
    let finalTax = 0;
    if (netIncome <= 150000) finalTax = 0;
    else if (netIncome <= 300000) finalTax = (netIncome - 150000) * 0.05;
    else if (netIncome <= 500000) finalTax = 7500 + (netIncome - 300000) * 0.10;
    else if (netIncome <= 750000) finalTax = 27500 + (netIncome - 500000) * 0.15;
    else if (netIncome <= 1000000) finalTax = 65000 + (netIncome - 750000) * 0.20;
    else if (netIncome <= 2000000) finalTax = 115000 + (netIncome - 1000000) * 0.25;
    else if (netIncome <= 5000000) finalTax = 365000 + (netIncome - 2000000) * 0.30;
    else finalTax = 1265000 + (netIncome - 5000000) * 0.35;
    return finalTax;
  };

  // ... (Logic useEffect เหมือนเดิม) ...
  useEffect(() => {
    const incomeNum = parseFloat(income.replace(/,/g, '')) || 0;
    const deduction = incomeNum * 0.6; 
    const allowance = 60000; 
    let net = incomeNum - deduction - allowance;
    if (net < 0) net = 0;
    const tax = calculateTaxStep(net);
    setResult({ totalIncome: incomeNum, deduction, allowance, netIncome: net, taxPayable: tax });
  }, [income]);

  return (
    <div className="w-full">
      <div className="bg-zinc-900/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-black overflow-hidden border border-zinc-800">
        
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-zinc-800 to-black p-8 text-center border-b border-zinc-800">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
          <h2 className="text-3xl font-bold text-white mb-2">คำนวณภาษีแม่ค้าออนไลน์</h2>
          <p className="text-zinc-400">รู้ทันภาษี วางแผนได้ทันที</p>
        </div>

        <div className="p-6 md:p-8 space-y-8">

          {/* Input Section */}
          <div className="relative group">
            <label className="block text-orange-500 font-semibold mb-2 text-sm uppercase tracking-wider">
              ระบุรายได้ทั้งปี (บาท)
            </label>
            <div className="relative flex items-center">
              {/* Input ช่องกลาง */}
              <NumericFormat
                value={income}
                allowLeadingZeros={false}
                thousandSeparator=","
                decimalScale={0} // ไม่เอาทศนิยม (ถ้าจะเอาให้แก้เป็น 2)
                onValueChange={(values) => {
                  // เก็บค่าแบบมีลูกน้ำลง State (เพื่อให้ Logic คำนวณเดิมทำงานต่อได้เลยไม่ต้องแก้อะไร)
                  setIncome(values.formattedValue);
                }}
                placeholder="เช่น 1,000,000"
                className="w-full pl-6 pr-16 py-5 text-3xl font-bold text-white bg-zinc-950 rounded-xl border-2 border-zinc-800 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 focus:outline-none transition-all placeholder:text-zinc-700"
              />
              {/* ข้อความ THB ลอยอยู่ขวาสุด */}
              <div className="absolute right-6 pointer-events-none text-zinc-500 font-bold">
                THB
              </div>
            </div>
            <p className="text-xs text-zinc-500 mt-2">*กรอกรายได้รวมทั้งหมดก่อนหักค่าใช้จ่าย</p>
          </div>

          {/* Grid Result */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* Component Card ย่อย */}
             <ResultCard 
                icon={<Wallet />} 
                label="รายได้รวม" 
                value={result.totalIncome} 
                color="text-blue-400" 
                bgColor="bg-blue-400/10" 
             />
             <ResultCard 
                icon={<Coins />} 
                label="เงินได้สุทธิ (คิดภาษี)" 
                value={result.netIncome} 
                color="text-green-400" 
                bgColor="bg-green-400/10"
             />
             <ResultCard 
                icon={<TrendingDown />} 
                label="หักเหมา 60%" 
                value={result.deduction} 
                color="text-orange-400" 
                bgColor="bg-orange-400/10"
                isNegative
             />
             <ResultCard 
                icon={<User />} 
                label="ลดหย่อนส่วนตัว" 
                value={result.allowance} 
                color="text-purple-400" 
                bgColor="bg-purple-400/10"
                isNegative
             />
          </div>

          {/* Grand Total */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 to-red-600 p-1">
             <div className="bg-zinc-950 rounded-xl p-8 text-center relative overflow-hidden group hover:bg-zinc-900 transition-all cursor-default">
                 {/* Glow Animation */}
                 <div className="absolute inset-0 bg-orange-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 
                 <p className="text-zinc-400 mb-2 relative z-10 font-medium">ภาษีที่ต้องจ่ายโดยประมาณ</p>
                 <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 relative z-10">
                    {result.taxPayable.toLocaleString()}
                    <span className="text-2xl font-normal text-zinc-600 ml-2">บาท</span>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// Component ย่อยสำหรับการ์ดเล็กๆ (ช่วยให้โค้ดอ่านง่ายขึ้น)
const ResultCard = ({ icon, label, value, color, bgColor, isNegative = false }: any) => (
    <div className="group p-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-orange-500/50 hover:shadow-[0_0_20px_rgba(234,88,12,0.1)] transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start justify-between mb-2">
        <div className={`p-2 rounded-lg ${bgColor} ${color}`}>
            {React.cloneElement(icon, { size: 20 })}
        </div>
        {isNegative && <span className="text-xs font-bold text-red-500 bg-red-500/10 px-2 py-1 rounded">- รายจ่าย</span>}
      </div>
      <div>
        <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider mb-1">{label}</p>
        <p className={`text-xl font-bold text-zinc-200 group-hover:text-white transition-colors`}>
            {isNegative ? '- ' : ''}{value.toLocaleString()}
        </p>
      </div>
    </div>
);

export default TaxCalculator;