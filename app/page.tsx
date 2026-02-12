'use client'
import { useState } from 'react'

export default function Calculator() {
  const [bill, setBill] = useState<number>(0)
  const [tipPercent, setTipPercent] = useState<number>(0)
  const [billTotal, setBillTotal] = useState<number>(0)

  const calculateTotal = () => {
    const tip = bill * (tipPercent / 100)
    setBillTotal(bill + tip)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-100">
      <div className="bg-orange-50 p-10 rounded-2xl shadow-xl w-[500px]">

        <h1 className="text-3xl font-bold text-center mb-8 text-orange-700">
          Tip Calculator
        </h1>

        {/* Bill Input */}
        <div className="mb-6">
          <label className="block text-lg font-semibold mb-2 text-orange-800">
            Bill Amount
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            className="w-full p-3 rounded-lg bg-orange-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"

          />
        </div>

        {/* Tip Input */}
        <div className="mb-6">
          <label className="block text-lg font-semibold mb-2 text-orange-800">
            Tip (%)
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={tipPercent}
            onChange={(e) => setTipPercent(Number(e.target.value))}
            className="w-full p-3 rounded-lg bg-orange-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"

          />
        </div>

        {/* Calculate Button */}
        <button
          onClick={calculateTotal}
          className="w-full bg-orange-400 hover:bg-orange-500 text-white py-3 rounded-lg text-lg font-bold transition"
        >
          Calculate
        </button>

        {/* Result */}
        <div className="mt-8 bg-orange-200 p-5 rounded-lg text-center">
          <p className="text-lg text-orange-900">Bill Total</p>
          <p className="text-3xl font-bold text-orange-800">
            {billTotal}
          </p>
        </div>

      </div>
    </div>
  )
}
