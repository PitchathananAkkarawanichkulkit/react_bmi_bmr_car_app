
import React, { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import carIcon from './../assets/images/car.png';

/**
 * @param {number} price 
 * @param {number} downPayment 
 * @param {number} interestRate 
 * @param {number} durationMonths 
 * @returns {{monthlyPayment: string, loanAmount: string, totalInterest: string, totalPayment: string}} 
 */
const calculateInstallment = (price, downPayment, interestRate, durationMonths) => {
  const P = parseFloat(price || 0);
  const D = parseFloat(downPayment || 0);
  const R = parseFloat(interestRate || 0);
  const T = parseInt(durationMonths || 0);


  if (P <= 0 || T <= 0 || R < 0 || P < D) {
    return { monthlyPayment: '0.00', loanAmount: '0.00', totalInterest: '0.00', totalPayment: '0.00' };
  }

  const loanAmount = P - D;


  const durationYears = T / 12;
  const totalInterest = loanAmount * (R / 100) * durationYears;


  const totalPayment = loanAmount + totalInterest;


  const monthlyPayment = totalPayment / T;

  return {
    monthlyPayment: monthlyPayment.toFixed(2),
    loanAmount: loanAmount.toFixed(2),
    totalInterest: totalInterest.toFixed(2),
    totalPayment: totalPayment.toFixed(2),
  };
};

const DURATION_OPTIONS = [
  { value: 24, label: '24 เดือน' },
  { value: 36, label: '36 เดือน' },
  { value: 48, label: '48 เดือน' },
  { value: 60, label: '60 เดือน' },
  { value: 72, label: '72 เดือน' },
  { value: 84, label: '84 เดือน' },
];

const CarInstallmentCalculator = () => {

  const [price, setPrice] = useState('');
  const [downPayment, setDownPayment] = useState('');
  const [interestRate, setInterestRate] = useState('3.00');
  const [durationMonths, setDurationMonths] = useState(DURATION_OPTIONS[2].value);
  const [isCalculated, setIsCalculated] = useState(false);


  const handleReset = useCallback(() => {
    setPrice('');
    setDownPayment('');
    setInterestRate('3.00');
    setDurationMonths(DURATION_OPTIONS[2].value);
    setIsCalculated(false);
  }, []);

  const handleCalculate = useCallback(() => {
    if (!price || !downPayment || !interestRate) {
      alert('กรุณาป้อนข้อมูล ราคา เงินดาวน์ และอัตราดอกเบี้ย');
      setIsCalculated(false);
      return;
    }
    setIsCalculated(true);
  }, [price, downPayment, interestRate]);


  const results = useMemo(() => {
    if (!isCalculated) {
      return { monthlyPayment: '0.00', loanAmount: '0.00', totalInterest: '0.00', totalPayment: '0.00' };
    }
    return calculateInstallment(price, downPayment, interestRate, durationMonths);
  }, [price, downPayment, interestRate, durationMonths, isCalculated]);


  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    setIsCalculated(false);
  };

  const formatNumber = (value) => {
    return parseFloat(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-150 h-220 bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-600/60">


        <header className="text-center mb-8">
          <h2 className="text-2xl font-bold text-blue-700">
            Car Installment Calculator
          </h2>
          <p className="text-gray-500 mt-1">
            คำนวณ Car Installment
          </p>


          <div className="w-24 h-24 mx-auto my-4 relative">
            <img
              src={carIcon} id='carIcon'
              alt="Car Loan Icon"
              className="w-full h-full object-contain"
            />
          </div>
        </header>


        <div className="space-y-4">


          <InputGroup label="ราคารถ (บาท)"
            placeholder="เช่น 700000"
            type="number"
            value={price} onChange={handleChange(setPrice)} />


          <InputGroup label="เงินดาวน์ (บาท)"
            placeholder="เช่น 100000"
            type="number"
            value={downPayment} onChange={handleChange(setDownPayment)} />


          <InputGroup label="ดอกเบี้ย (%)"
            placeholder="เช่น 3.00"
            type="number"
            value={interestRate} onChange={handleChange(setInterestRate)} />

          <div>
            <label htmlFor="duration"
              className="block text-sm font-medium text-gray-700">
              ระยะเวลาผ่อนชำระ
            </label>
            <select
              id="duration"
              value={durationMonths}
              onChange={handleChange(setDurationMonths)}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm
                         focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white bg-no-repeat 
                         bg-position-[right_0.75rem_center] bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E')]"
            >
              {DURATION_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

        </div>

        <div className="mt-8 space-y-4 sm:flex sm:space-y-0 sm:space-x-4">
          <button
            onClick={handleCalculate}
            className="w-full py-3 px-4 rounded-lg shadow-sm text-lg font-medium
                       text-white bg-blue-600 hover:bg-blue-700 focus:outline-none 
                        focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
          >
            คำนวณ
          </button>


          <button
            onClick={handleReset}
            className="w-full py-3 px-4 rounded-lg shadow-sm text-lg font-medium
                       text-white bg-gray-400 hover:bg-gray-500 focus:outline-none focus:ring-2 
                       focus:ring-offset-2 focus:ring-gray-400 transition duration-150"
          >
            รีเซ็ต
          </button>
        </div>

        <div className="mt-8 text-center text-lg font-semibold">
          <p>
            ยอดผ่อนต่อเดือนโดยประมาณ:
            <span className="ml-2 text-2xl font-bold text-blue-600">
              {formatNumber(results.monthlyPayment)} บาท
            </span>
          </p>
          <p className="text-sm text-gray-500 mt-2">
            (ยอดจัดไฟแนนซ์: {formatNumber(results.loanAmount)} บาท)
          </p>
          <p className="text-sm text-gray-500">
            (ดอกเบี้ยทั้งหมด: {formatNumber(results.totalInterest)} บาท)
          </p>
        </div>

        <div className="mt-6">
          <Link to="/" className="block w-full text-center">
            <button
              className="w-full py-3 px-4 border border-transparent rounded-lg
                                 text-lg font-medium text-blue-600 bg-transparent
                                 hover:bg-blue-50 focus:outline-none focus:ring-2 
                                 focus:ring-offset-2 focus:ring-blue-500 
                                 transition duration-150">
              กลับหน้าหลัก
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};


const InputGroup = ({ label, placeholder, type = 'text', value, onChange }) => (
  <div>
    <label htmlFor={label} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <input
      type={type}
      id={label}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg 
                shadow-sm focus:ring-blue-500 focus:border-blue-500"
    />
  </div>
);

export default CarInstallmentCalculator;