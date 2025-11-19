import React from 'react'
import logo from './../assets/images/logo (2).png'
import bmi from './../assets/images/bmi.png'
import bmr from './../assets/images/bmr.png'
import car from './../assets/images/car.png'
import { Link } from 'react-router-dom'


export default function Home() {


  return (
    <>
      <div className="text-center mt-10">
        <img src={logo} id="logo" alt="logo" className='w-50 h-50 mx-auto' />
        <h1 className='mt-5 text-4xl font-bold text-blue-700 '>
          เครื่องมือคำนวณออนไลน์
        </h1>
        <h6 className='mt-3 text-1xl text-gray-400'>
          เลือกการคำนวณที่คุณต้องการจากรายการด้านล่าง
        </h6>
      </div>

      <div className='flex justify-center gap-20 mt-20'>
        <div className='border-white rounded-2xl shadow-2xl w-70 h-70 hover:shadow-blue-600/60'>
          <Link to="/bmi">
            <img className='w-35 h-35 mx-auto mt-10'
              src={bmi} id="bmi" alt="BMI" />
            <h5 className='text-center font-bold mt-2'>
              BMI (ดัชนีมวลกาย)
            </h5>
            <h5 className='text-center text-xs text-gray-500 mt-2'>
              คำนวณว่าน้ำหนักของคุณเหมาะสมกับส่วนสูงหรือไม่
            </h5>
          </Link>

        </div>

        <div className='border-white rounded-2xl shadow-2xl w-70 h-70 hover:shadow-blue-600/60'>
          <Link to="/bmr">
            <img className='w-35 h-35 mx-auto mt-10'
              src={bmr} id="bmi" alt="BMI" />
            <h5 className='text-center font-bold mt-2'>
              BMR (อัตราการเผาผลาญพลังงาน)
            </h5>
            <h5 className='text-center text-xs text-gray-500 mt-2'>
              คำนวณพลังงานขั้นต่ำที่ร่างกายต้องการในแต่ละวัน
            </h5>
          </Link>

        </div>

        <div className='border-white rounded-2xl shadow-2xl w-70 h-70 hover:shadow-blue-600/60'>
          <Link to="/car">
            <img className='w-35 h-35 mx-auto mt-10'
              src={car} id="bmi" alt="BMI" />
            <h5 className='text-center font-bold mt-2'>
              CAR (การผ่อนชำระรถยนต์)
            </h5>
            <h5 className='text-center text-xs text-gray-500 mt-2'>
              คำนวณยอดการผ่อนต่อเดือนและดอกเบี้ยรถยนต์
            </h5>
          </Link>

        </div>

      </div>
    </>
  )
}
