import React, { useEffect } from 'react'
import DtiHeader from '../components/DtiHeader'
import { useState } from 'react';

export default function Dtipage01() {
  const [money, setMoney] = useState('');
  const [people, setPeople] = useState('');
  const [moneyShare, setMoneyShare] = useState('0.00');
  
  const MoneyShare = (e) => {
    let moneyInput = parseFloat(money)
    let peopleInput = parseFloat(people)
    let result = moneyInput / peopleInput
    setMoneyShare(result.toFixed(2))
}

  useEffect(() => {
    MoneyShare();

  }, [money, people]);

  const handleIputPeople = (e) => {
    setPeople(e.target.value)
  }

  const handleCalMoneyShareClick = () => {
    //Validate
    if(money =='' || people=='') {
      alert('กรุณาตรวจสอบการป้อนจำนวนเงินและจำนวนคน')
      return;
    }
    MoneyShare()

    if(people <= 0) {
      alert('จำนวนคนต้องมากกว่า 0')
      return;
    }
  }

  return (
    <div>
      <DtiHeader title='DTI PAGE A' detail='Hello...^_^'/>
      
      <div className='mt-10 text-center text-blue-600 text-2xl font-bold'>
        Money Share V.1.0
      </div>

      <div className='mt-10 w-8/12 border-2 border-gray-200 mx-auto p-8 shadow-lg rounded-xl flex flex-col'>
        <label>ป้อนเงิน (บาท)</label>
        <input  value={money} placeholder='0.00' 
                onChange={(e) => setMoney(e.target.value)}
                type="number" className='border border-gray-400 p-2 mt-2 mb-5 rounded' />
        <label>ป้อนคน (คน)</label>
        <input value={people} placeholder='0.00' 
                onChange={handleIputPeople}
                type="number" className='border border-gray-400 p-2 mt-2 mb-5 rounded' />

        <button 
        onClick={handleCalMoneyShareClick}
        className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
          คำนวณ
        </button>

        <div className='text-center mt-5'>
          หารกันคนละ
          <span className='mx-5 text-2xl text-red-600 font-bold'>
            {moneyShare}
          </span>
          บาท      
        </div>

      </div>
      
    </div>
  )
}
