import React, { useState } from 'react';
import { FEE_SCHEDULE, SCHOOL_INFO } from '../data/schoolData';
import {
  Calculator,
  CheckCircle2,
  Download,
  Bus,
  Utensils,
  Award,
  Users,
  Sparkles,
  RefreshCw,
  Shirt,
  BookOpen,
  UserPlus,
  Info,
  Percent,
  Layers,
  CalendarDays
} from 'lucide-react';

interface FeeCalculatorProps {
  onOpenEnrollment?: () => void;
}

export const FeeCalculator: React.FC<FeeCalculatorProps> = ({ onOpenEnrollment }) => {
  // State variables
  const [selectedGradeIndex, setSelectedGradeIndex] = useState<number>(1); // Grade 1-3 default
  const [isNewStudent, setIsNewStudent] = useState<boolean>(true);
  const [numberOfChildren, setNumberOfChildren] = useState<number>(1);
  const [includeLunch, setIncludeLunch] = useState<boolean>(true);
  const [transportZone, setTransportZone] = useState<'zone1' | 'zone2' | 'none'>('zone1');
  const [selectedClub, setSelectedClub] = useState<'stem' | 'music' | 'quran' | 'martial' | 'none'>('stem');
  const [includeUniform, setIncludeUniform] = useState<boolean>(true);
  const [includeStationery, setIncludeStationery] = useState<boolean>(true);

  // Selected Grade Base Fee
  const baseFee = FEE_SCHEDULE[selectedGradeIndex] || FEE_SCHEDULE[0];

  // Calculations
  const discountRate = numberOfChildren === 2 ? 0.05 : numberOfChildren >= 3 ? 0.10 : 0;
  const tuitionPerChild = baseFee.tuitionFeePerTerm * (1 - discountRate);
  const siblingSavingsPerChild = baseFee.tuitionFeePerTerm * discountRate;

  const activityPerChild = baseFee.activityFeePerTerm;
  const ictPerChild = baseFee.ictLabFeePerTerm;

  const lunchCostPerChild = includeLunch ? 3500 : 0;
  const transportCostPerChild =
    transportZone === 'zone1' ? 4000 : transportZone === 'zone2' ? 5500 : 0;
  const clubCostPerChild =
    selectedClub === 'stem'
      ? 1500
      : selectedClub === 'music'
      ? 1000
      : selectedClub === 'martial'
      ? 1200
      : 0;

  // Term total per child
  const mandatoryTermPerChild = tuitionPerChild + activityPerChild + ictPerChild;
  const optionalTermPerChild = lunchCostPerChild + transportCostPerChild + clubCostPerChild;
  const totalTermPerChild = mandatoryTermPerChild + optionalTermPerChild;

  // Total for all children per term
  const totalTermAllChildren = totalTermPerChild * numberOfChildren;

  // One-time fees per child
  const admissionFee = isNewStudent ? baseFee.admissionFeeOnce : 0;
  const uniformFee = isNewStudent && includeUniform ? 4500 : 0;
  const stationeryFee = isNewStudent && includeStationery ? 2500 : 0;
  const oneOffPerChild = admissionFee + uniformFee + stationeryFee;
  const totalOneOffAllChildren = oneOffPerChild * numberOfChildren;

  // Grand Totals
  const firstTermGrandTotal = totalTermAllChildren + totalOneOffAllChildren;
  const annualEstimate = totalTermAllChildren * 3 + totalOneOffAllChildren;

  const handleReset = () => {
    setSelectedGradeIndex(1);
    setIsNewStudent(true);
    setNumberOfChildren(1);
    setIncludeLunch(true);
    setTransportZone('zone1');
    setSelectedClub('stem');
    setIncludeUniform(true);
    setIncludeStationery(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/20 dark:border-gold-500/30 rounded-3xl p-6 sm:p-8 shadow-xl space-y-8">
      
      {/* Calculator Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-soft-beige dark:border-chocolate-800">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-chocolate-800 text-gold-400 flex items-center justify-center border border-gold-500/30 shadow-md shrink-0">
            <Calculator className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-heading font-bold text-xl text-chocolate-900 dark:text-gold-300">
                Interactive Fee Estimator
              </h3>
              <span className="px-2.5 py-0.5 bg-caramel-100 dark:bg-chocolate-950 text-caramel-700 dark:text-gold-400 font-mono text-[11px] font-bold rounded-full border border-gold-500/20">
                Term III 2026
              </span>
            </div>
            <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70 mt-0.5">
              Customize grade levels, enrollment status, transport routes, and optional services to calculate transparent fee estimates.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-caramel-600 dark:text-gold-400 hover:text-caramel-700 dark:hover:text-gold-300 bg-soft-beige dark:bg-chocolate-950 px-3.5 py-2 rounded-xl border border-chocolate-900/10 dark:border-gold-500/20 transition-colors cursor-pointer self-start md:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Calculator</span>
        </button>
      </div>

      {/* Main Grid: Controls vs Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Configurator Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Section 1: Basic Learner Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-caramel-600 dark:text-gold-400">
              <Layers className="w-4 h-4" />
              <span>1. Learner Profile & Grade Level</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Enrollment Status Switcher */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-chocolate-900 dark:text-warm-bg">
                  Admission Status
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-soft-beige dark:bg-chocolate-950 rounded-xl border border-chocolate-900/10 dark:border-chocolate-800 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setIsNewStudent(true)}
                    className={`py-2 px-3 rounded-lg transition-all cursor-pointer text-center ${
                      isNewStudent
                        ? 'bg-chocolate-800 text-gold-300 font-bold shadow-xs'
                        : 'text-chocolate-800 dark:text-warm-bg/80 hover:bg-white/50'
                    }`}
                  >
                    New Admission
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsNewStudent(false)}
                    className={`py-2 px-3 rounded-lg transition-all cursor-pointer text-center ${
                      !isNewStudent
                        ? 'bg-chocolate-800 text-gold-300 font-bold shadow-xs'
                        : 'text-chocolate-800 dark:text-warm-bg/80 hover:bg-white/50'
                    }`}
                  >
                    Continuing
                  </button>
                </div>
              </div>

              {/* Number of Children / Sibling Discount */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-chocolate-900 dark:text-warm-bg flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5 text-caramel-500" />
                    <span>Number of Children</span>
                  </label>
                  {discountRate > 0 && (
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/20">
                      {discountRate * 100}% Sibling Discount Applied!
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                  {[1, 2, 3].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNumberOfChildren(num)}
                      className={`py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                        numberOfChildren === num
                          ? 'bg-chocolate-800 text-gold-300 border-gold-400 shadow-sm'
                          : 'bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg border-transparent'
                      }`}
                    >
                      {num === 3 ? '3+ Children' : `${num} Child${num > 1 ? 'ren' : ''}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grade Level Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-chocolate-900 dark:text-warm-bg flex justify-between items-center">
                <span>Select Grade Level</span>
                <span className="text-[11px] text-caramel-600 dark:text-gold-400 font-normal">
                  KICD CBC Accredited Framework
                </span>
              </label>
              <select
                value={selectedGradeIndex}
                onChange={(e) => setSelectedGradeIndex(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 font-semibold text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none focus:ring-2 focus:ring-caramel-500 cursor-pointer"
              >
                {FEE_SCHEDULE.map((item, idx) => (
                  <option key={idx} value={idx}>
                    {item.gradeRange} — Base Tuition: KES {item.tuitionFeePerTerm.toLocaleString()}/term
                  </option>
                ))}
              </select>
            </div>
          </div>


          {/* Section 2: Optional Transport & Meals */}
          <div className="space-y-4 pt-2 border-t border-soft-beige dark:border-chocolate-800">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-caramel-600 dark:text-gold-400">
              <Bus className="w-4 h-4" />
              <span>2. Transport, Meals & Co-Curricular Services</span>
            </div>

            {/* Bus Transport Route */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-chocolate-900 dark:text-warm-bg flex justify-between items-center">
                <span>School Bus Transport Route</span>
                <span className="text-[10px] text-chocolate-600 dark:text-warm-bg/70">
                  Doorstep & Designated Route Pickup
                </span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setTransportZone('zone1')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    transportZone === 'zone1'
                      ? 'bg-chocolate-800 text-gold-300 border-gold-400 font-semibold shadow-sm'
                      : 'bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg border-transparent'
                  }`}
                >
                  <div className="font-bold">Zone 1 — Central</div>
                  <div className="text-[11px] opacity-80 mt-1">Wajir Town (+KES 4,000)</div>
                </button>

                <button
                  type="button"
                  onClick={() => setTransportZone('zone2')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    transportZone === 'zone2'
                      ? 'bg-chocolate-800 text-gold-300 border-gold-400 font-semibold shadow-sm'
                      : 'bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg border-transparent'
                  }`}
                >
                  <div className="font-bold">Zone 2 — Suburbs</div>
                  <div className="text-[11px] opacity-80 mt-1">Outer Routes (+KES 5,500)</div>
                </button>

                <button
                  type="button"
                  onClick={() => setTransportZone('none')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    transportZone === 'none'
                      ? 'bg-chocolate-800 text-gold-300 border-gold-400 font-semibold shadow-sm'
                      : 'bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg border-transparent'
                  }`}
                >
                  <div className="font-bold">No Transport</div>
                  <div className="text-[11px] opacity-80 mt-1">Self Pick-up/Drop-off</div>
                </button>
              </div>
            </div>

            {/* Meals & Clubs Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Hot Lunch Checkbox Card */}
              <div
                onClick={() => setIncludeLunch(!includeLunch)}
                className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                  includeLunch
                    ? 'bg-caramel-50/70 dark:bg-chocolate-950 border-caramel-500 text-chocolate-900 dark:text-warm-bg'
                    : 'bg-soft-beige dark:bg-chocolate-950 border-transparent text-chocolate-700 dark:text-warm-bg/70'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-caramel-500 text-white flex items-center justify-center shrink-0">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Hot Lunch Program</div>
                    <div className="text-[10px] text-chocolate-600 dark:text-warm-bg/70">
                      Nutritious Meal (+KES 3,500/term)
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={includeLunch}
                  onChange={(e) => setIncludeLunch(e.target.checked)}
                  className="w-4 h-4 accent-caramel-500 rounded cursor-pointer"
                />
              </div>

              {/* Co-Curricular Club Select */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-chocolate-900 dark:text-warm-bg flex items-center space-x-1">
                  <Award className="w-3.5 h-3.5 text-caramel-500" />
                  <span>Co-Curricular Club</span>
                </label>
                <select
                  value={selectedClub}
                  onChange={(e) => setSelectedClub(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-xl bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 text-xs font-medium text-chocolate-900 dark:text-warm-bg focus:outline-none cursor-pointer"
                >
                  <option value="stem">Robotics & Solar Coding (+KES 1,500)</option>
                  <option value="music">Music & Performing Arts (+KES 1,000)</option>
                  <option value="martial">Taekwondo & Self Defense (+KES 1,200)</option>
                  <option value="quran">Quran & Ethics (Complimentary)</option>
                  <option value="none">No Special Club</option>
                </select>
              </div>

            </div>
          </div>


          {/* Section 3: Starter Kit & Uniforms (for New Students) */}
          {isNewStudent && (
            <div className="space-y-3 pt-2 border-t border-soft-beige dark:border-chocolate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-caramel-600 dark:text-gold-400">
                  <Shirt className="w-4 h-4" />
                  <span>3. New Admission Starter Kit (Once-Off)</span>
                </div>
                <span className="text-[10px] text-chocolate-600 dark:text-warm-bg/70 font-medium">
                  Paid only in Term 1
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Official Uniform Checkbox */}
                <div
                  onClick={() => setIncludeUniform(!includeUniform)}
                  className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                    includeUniform
                      ? 'bg-caramel-50/70 dark:bg-chocolate-950 border-caramel-500 text-chocolate-900 dark:text-warm-bg'
                      : 'bg-soft-beige dark:bg-chocolate-950 border-transparent text-chocolate-700 dark:text-warm-bg/70'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Shirt className="w-4 h-4 text-caramel-500 shrink-0" />
                    <div>
                      <div className="font-bold">Official School Uniform Set</div>
                      <div className="text-[10px] opacity-80">2 Shirts, Trousers/Skirt, PE Kit (+KES 4,500)</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeUniform}
                    onChange={(e) => setIncludeUniform(e.target.checked)}
                    className="w-4 h-4 accent-caramel-500 rounded cursor-pointer"
                  />
                </div>

                {/* Stationery & Workbooks Checkbox */}
                <div
                  onClick={() => setIncludeStationery(!includeStationery)}
                  className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                    includeStationery
                      ? 'bg-caramel-50/70 dark:bg-chocolate-950 border-caramel-500 text-chocolate-900 dark:text-warm-bg'
                      : 'bg-soft-beige dark:bg-chocolate-950 border-transparent text-chocolate-700 dark:text-warm-bg/70'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-caramel-500 shrink-0" />
                    <div>
                      <div className="font-bold">CBC Workbooks & Stationery</div>
                      <div className="text-[10px] opacity-80">Exercise books & learning materials (+KES 2,500)</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeStationery}
                    onChange={(e) => setIncludeStationery(e.target.checked)}
                    className="w-4 h-4 accent-caramel-500 rounded cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

        </div>


        {/* Right Column: Fee Statement Summary Card (5 Cols) */}
        <div className="lg:col-span-5 bg-gradient-to-b from-soft-beige to-warm-bg dark:from-chocolate-950 dark:to-chocolate-900 border-2 border-gold-500/30 rounded-3xl p-6 flex flex-col justify-between space-y-6 shadow-md">
          
          <div className="space-y-4">
            
            {/* Summary Title */}
            <div className="flex justify-between items-center pb-3 border-b border-chocolate-900/10 dark:border-chocolate-800">
              <div>
                <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-wider block">
                  Detailed Estimate Summary
                </span>
                <h4 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                  {baseFee.gradeRange}
                </h4>
              </div>

              <div className="text-right font-mono text-xs">
                <span className="font-bold text-chocolate-900 dark:text-warm-bg block">
                  {numberOfChildren} Learner{numberOfChildren > 1 ? 's' : ''}
                </span>
                <span className="text-[10px] text-caramel-600 dark:text-gold-400">
                  {isNewStudent ? 'New Admission' : 'Continuing'}
                </span>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="space-y-2.5 text-xs text-chocolate-800 dark:text-warm-bg/90 font-body">
              
              {/* Tuition */}
              <div className="flex justify-between items-center">
                <span>
                  Base Tuition ({numberOfChildren} x KES {baseFee.tuitionFeePerTerm.toLocaleString()}):
                </span>
                <span className="font-semibold">
                  KES {(baseFee.tuitionFeePerTerm * numberOfChildren).toLocaleString()}
                </span>
              </div>

              {/* Sibling Discount */}
              {discountRate > 0 && (
                <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400 font-medium">
                  <span className="flex items-center space-x-1">
                    <Percent className="w-3 h-3" />
                    <span>Sibling Discount ({discountRate * 100}%):</span>
                  </span>
                  <span>
                    - KES {(siblingSavingsPerChild * numberOfChildren).toLocaleString()}
                  </span>
                </div>
              )}

              {/* Activity & Library */}
              <div className="flex justify-between items-center">
                <span>Activity & Library Levy:</span>
                <span className="font-semibold">
                  KES {(activityPerChild * numberOfChildren).toLocaleString()}
                </span>
              </div>

              {/* ICT Lab */}
              <div className="flex justify-between items-center">
                <span>ICT Lab & E-Learning Levy:</span>
                <span className="font-semibold">
                  KES {(ictPerChild * numberOfChildren).toLocaleString()}
                </span>
              </div>

              {/* Lunch */}
              {includeLunch && (
                <div className="flex justify-between items-center text-caramel-700 dark:text-gold-300">
                  <span>Nutritious Lunch Program:</span>
                  <span className="font-semibold">
                    KES {(lunchCostPerChild * numberOfChildren).toLocaleString()}
                  </span>
                </div>
              )}

              {/* Transport */}
              {transportCostPerChild > 0 && (
                <div className="flex justify-between items-center text-caramel-700 dark:text-gold-300">
                  <span>Bus Transport ({transportZone === 'zone1' ? 'Zone 1' : 'Zone 2'}):</span>
                  <span className="font-semibold">
                    KES {(transportCostPerChild * numberOfChildren).toLocaleString()}
                  </span>
                </div>
              )}

              {/* Club */}
              {clubCostPerChild > 0 && (
                <div className="flex justify-between items-center text-caramel-700 dark:text-gold-300">
                  <span>Specialized Club Membership:</span>
                  <span className="font-semibold">
                    KES {(clubCostPerChild * numberOfChildren).toLocaleString()}
                  </span>
                </div>
              )}

              {/* Divider for One-Offs */}
              {isNewStudent && totalOneOffAllChildren > 0 && (
                <div className="pt-2 border-t border-dashed border-chocolate-900/15 dark:border-chocolate-800 space-y-2">
                  <div className="text-[11px] font-bold text-caramel-700 dark:text-gold-400 uppercase tracking-wider">
                    One-Off Registration & Starter Kit:
                  </div>

                  {admissionFee > 0 && (
                    <div className="flex justify-between items-center pl-2 text-[11px]">
                      <span>Registration & Placement Levy:</span>
                      <span className="font-semibold">
                        KES {(admissionFee * numberOfChildren).toLocaleString()}
                      </span>
                    </div>
                  )}

                  {uniformFee > 0 && (
                    <div className="flex justify-between items-center pl-2 text-[11px]">
                      <span>Official Uniform Set (2 Sets + PE):</span>
                      <span className="font-semibold">
                        KES {(uniformFee * numberOfChildren).toLocaleString()}
                      </span>
                    </div>
                  )}

                  {stationeryFee > 0 && (
                    <div className="flex justify-between items-center pl-2 text-[11px]">
                      <span>CBC Workbooks & Exercise Pack:</span>
                      <span className="font-semibold">
                        KES {(stationeryFee * numberOfChildren).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>

          {/* Totals & Grand Summary Card */}
          <div className="space-y-3 pt-3 border-t border-chocolate-900/15 dark:border-chocolate-800">
            
            {/* Subsequent Terms Cost */}
            <div className="p-3 bg-white/80 dark:bg-chocolate-950 rounded-2xl border border-chocolate-900/10 dark:border-chocolate-800 space-y-1">
              <div className="text-[11px] text-chocolate-700 dark:text-warm-bg/70 flex justify-between">
                <span>Subsequent Term Fee (Term 2 & 3):</span>
                <span className="font-bold text-chocolate-900 dark:text-warm-bg">
                  KES {totalTermAllChildren.toLocaleString()}
                </span>
              </div>
            </div>

            {/* 1st Term Grand Total Highlight Box */}
            <div className="p-4 bg-chocolate-800 text-gold-300 rounded-2xl border border-gold-500/30 shadow-md space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-warm-bg">
                  Total {isNewStudent ? '1st Term (New Admission)' : 'Term Fee'}:
                </span>
                <span className="font-mono text-[10px] text-gold-400 bg-chocolate-950 px-2 py-0.5 rounded">
                  {numberOfChildren} Learner{numberOfChildren > 1 ? 's' : ''}
                </span>
              </div>
              <div className="font-heading font-extrabold text-2xl text-gold-400 tracking-tight">
                KES {firstTermGrandTotal.toLocaleString()}
              </div>
              <div className="text-[10px] text-warm-bg/70 flex items-center space-x-1">
                <CalendarDays className="w-3 h-3 text-gold-400" />
                <span>Annual Full Year Estimate: KES {annualEstimate.toLocaleString()}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              {onOpenEnrollment && (
                <button
                  type="button"
                  onClick={onOpenEnrollment}
                  className="w-full py-3 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-heading font-bold text-xs uppercase tracking-wider rounded-xl shadow-md border border-gold-400/30 flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <UserPlus className="w-4 h-4 text-gold-200" />
                  <span>Apply with this Fee Estimate</span>
                </button>
              )}

              <button
                type="button"
                onClick={handlePrint}
                className="w-full py-2.5 bg-white dark:bg-chocolate-950 hover:bg-caramel-50 dark:hover:bg-chocolate-800 text-chocolate-900 dark:text-warm-bg border border-chocolate-900/10 dark:border-chocolate-700 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-caramel-500" />
                <span>Print / Save Fee Statement PDF</span>
              </button>
            </div>

            <p className="text-[10px] text-chocolate-600/80 dark:text-warm-bg/60 text-center italic pt-1">
              * Note: Fees are subject to official school board policy. Official invoices are issued upon placement confirmation.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};
