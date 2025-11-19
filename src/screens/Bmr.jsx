
import React, { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import bmrIcon from './../assets/images/bmr.png';

/**
 * @param {number} weightInKg 
 * @param {number} heightInCm 
 * @param {number} age 
 * @param {('male'|'female')} gender 
 * @returns {string} 
 */
const calculateBMRValue = (weightInKg, heightInCm, age, gender) => {
    const w = parseFloat(weightInKg);
    const h = parseFloat(heightInCm);
    const a = parseInt(age);

    if (w > 0 && h > 0 && a > 0 && gender) {
        let bmr = (10 * w) + (6.25 * h) - (5 * a);

        if (gender === 'male') {
            bmr += 5;
        } else if (gender === 'female') {
            bmr -= 161;
        } else {
            return '0.00';
        }

        return bmr.toFixed(2);
    }
    return '0.00';
};


const BMRCalculator = () => {

    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('male');
    const [isCalculated, setIsCalculated] = useState(false);


    const handleReset = useCallback(() => {
        setWeight('');
        setHeight('');
        setAge('');
        setGender('male');
        setIsCalculated(false);
    }, []);

    const handleCalculate = useCallback(() => {
        if (weight.trim() === '' || height.trim() === '' || age.trim() === '') {
            alert('กรุณาป้อนข้อมูล น้ำหนัก ส่วนสูง และอายุ ให้ครบถ้วน');
            setIsCalculated(false);
            return;
        }
        if (parseFloat(age) <= 0 || parseFloat(weight) <= 0 || parseFloat(height) <= 0) {
            alert('ค่าที่ป้อนต้องมากกว่าศูนย์');
            setIsCalculated(false);
            return;
        }
        setIsCalculated(true);
    }, [weight, height, age]);


    const bmrResult = useMemo(() => {
        if (!isCalculated) return '0.00';
        return calculateBMRValue(weight, height, age, gender);
    }, [weight, height, age, gender, isCalculated]);


    const handleChange = (setter) => (e) => {
        setter(e.target.value);
        setIsCalculated(false);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-150 h-210 bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-600/60">


                <header className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-blue-700">
                        BMR Calculator
                    </h2>
                    <p className="text-gray-500 mt-1">
                        คำนวณ BMR
                    </p>

                    <div className="w-20 h-20 mx-auto my-4 relative">
                        <img
                            src={bmrIcon} id='bmrIcon'
                            alt="BMR Icon"
                            className="w-full h-full object-contain"
                        />

                        <svg className="absolute top-1/2 left-1/2 transform translate-x-1/2 -translate-y-1/2
                                         text-white text-4xl bg-green-500 rounded-full p-1 shadow-md"
                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9.707 19.307l-4.707-4.707 1.414-1.414 3.293 3.293 8.293-8.293 1.414 1.414-9.707 9.707z" />
                        </svg>
                    </div>
                </header>


                <div className="space-y-6">

                    <div>
                        <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
                            ป้อนน้ำหนัก (กิโลกรัม)
                        </label>
                        <input
                            type="number"
                            id="weight"
                            placeholder="เช่น 65"
                            value={weight}
                            onChange={handleChange(setWeight)}
                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm
                                         focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>


                    <div>
                        <label htmlFor="height" className="block text-sm font-medium text-gray-700">
                            ป้อนส่วนสูง (เซนติเมตร)
                        </label>
                        <input
                            type="number"
                            id="height"
                            placeholder="เช่น 170"
                            value={height}
                            onChange={handleChange(setHeight)}
                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm
                                         focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>


                    <div>
                        <label htmlFor="age" className="block text-sm font-medium text-gray-700">
                            ป้อนอายุ (ปี)
                        </label>
                        <input
                            type="number"
                            id="age"
                            placeholder="เช่น 30"
                            value={age}
                            onChange={handleChange(setAge)}
                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg 
                                        shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            เพศ:
                        </label>
                        <div className="flex space-x-6">
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="male"
                                    checked={gender === 'male'}
                                    onChange={handleChange(setGender)}
                                    className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                />
                                <span className="ml-2 text-sm text-gray-700">ชาย</span>
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="female"
                                    checked={gender === 'female'}
                                    onChange={handleChange(setGender)}
                                    className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                />
                                <span className="ml-2 text-sm text-gray-700">หญิง</span>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="mt-8 space-y-4 sm:flex sm:space-y-0 sm:space-x-4">

                    <button
                        onClick={handleCalculate}
                        className="w-full py-3 px-4 rounded-lg shadow-sm text-lg font-medium text-white
                                     bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 
                                     focus:ring-offset-2 focus:ring-blue-500 transition duration-150">
                        คำนวณ BMR
                    </button>

                    <button
                        onClick={handleReset}
                        className="w-full py-3 px-4 rounded-lg shadow-sm text-lg font-medium text-white
                                     bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 
                                     focus:ring-offset-2 focus:ring-red-500 transition duration-150">
                        รีเซ็ต
                    </button>
                </div>

                <div className="mt-8 text-center text-lg font-semibold">
                    ค่า BMR ที่คำนวณได้:
                    <span className="ml-2 text-2xl font-bold text-blue-600">
                        {bmrResult}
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

export default BMRCalculator;