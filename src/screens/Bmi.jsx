import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import bmiIcon from './../assets/images/bmi.png';

export default function Bmi() {

  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmiResult, setBmiResult] = useState('0.00');


  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);


    if (w > 0 && h > 0) {
      const heightInMeters = h / 100;
      const bmi = w / (heightInMeters * heightInMeters);
      setBmiResult(bmi.toFixed(2));
    } else {
      alert('กรุณาป้อนน้ำหนักและความสูงที่ถูกต้อง');
      setBmiResult('0.00');
    }
  };

  const resetForm = () => {
    setWeight('');
    setHeight('');
    setBmiResult('0.00');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 ">
      <div className="w-full max-w-150 h-180 bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-600/60">

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-blue-700">
            BMI Calculator
          </h2>
          <p className="text-gray-500 mt-1">
            คำนวณ BMI
          </p>

          <div className="w-20 h-20 mx-auto my-4">
            <img className="w-full h-full object-contain"
              src={bmiIcon} id='bmiIcon' alt="BMI Icon"
            />
          </div>
        </div>

        <div>
          <div>
            <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
              ป้อนน้ำหนัก (กิโลกรัม)
            </label>
            <input
              type="number"
              id="weight"
              placeholder="เช่น 65"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg 
                        shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
          </div>

          <div className="mt-4">
            <label htmlFor="height" className="block text-sm font-medium text-gray-700">
              ป้อนส่วนสูง (เซนติเมตร)
            </label>
            <input
              type="number"
              id="height"
              placeholder="เช่น 170"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 
                        rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <button
            onClick={calculateBMI}
            className="w-full py-3 px-4 border border-transparent rounded-lg 
                        shadow-sm text-lg font-medium text-white bg-blue-600
                         hover:bg-blue-700 focus:outline-none focus:ring-2 
                         focus:ring-offset-2 focus:ring-blue-500 
                         transition duration-150">
            คำนวณ BMI
          </button>

          <button
            onClick={resetForm}
            className="w-full py-3 px-4 border border-gray-300 rounded-lg 
                      shadow-sm text-lg font-medium text-gray-700 bg-white
                       hover:bg-gray-50 focus:outline-none focus:ring-2 
                       focus:ring-offset-2 focus:ring-gray-400 
                       transition duration-150">
            รีเซ็ต
          </button>
        </div>

        <div className="mt-8 text-center text-lg font-semibold">
          ค่า BMI ที่คำนวณได้:
          <span className="ml-2 text-2xl font-bold text-blue-600">
            {bmiResult}
          </span>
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
