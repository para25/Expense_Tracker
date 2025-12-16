import React, { useEffect, useState } from 'react'
import api from './services/api'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'


export default function App() {
  const [txs, setTxs] = useState([])
  const [summary, setSummary] = useState({ income: 0, expense: 0, investment: 0, balance: 0 })

  useEffect(() => {
    const loadData = async () => {
      const res = await api.get(`/transactions`)
      setTxs(res.data)
      // Calculate summary from all transactions
      const allTxs = res.data
      const income = allTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
      const expense = allTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
      setSummary({ income, expense, balance: income - expense })
    }
    loadData()
  }, [])


  const onAdd = async (tx) => {
    setTxs(prev => [tx, ...prev])
    // Recalculate summary with new transaction
    const allTxs = [tx, ...txs]
    const income = allTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expense = allTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    setSummary({ income, expense, balance: income - expense })
  }


  return (
    <div className="min-h-screen p-6 bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Money Tracker</h1>
        <div className="mb-4 p-4 bg-white rounded shadow">
          <div className="flex justify-between">
            <div>
              <div className="text-sm text-gray-500">Income</div>
              <div className="text-xl font-semibold">₹{summary.income}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Expense</div>
              <div className="text-xl font-semibold">₹{summary.expense}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Investment</div>
              <div className="text-xl font-semibold">₹{summary.investment}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Balance</div>
              <div className="text-xl font-semibold">₹{summary.balance}</div>
            </div>
          </div>
        </div>


        <TransactionForm onAdd={onAdd} />
        <TransactionList txs={txs} />
      </div>
    </div>
  )
}