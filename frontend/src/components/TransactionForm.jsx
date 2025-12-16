import React, { useState } from 'react'
import api from '../services/api'


export default function TransactionForm({ onAdd }) {
    const [amount, setAmount] = useState('')
    const [type, setType] = useState('expense')
    const [category, setCategory] = useState('General')
    const [note, setNote] = useState('')


    const submit = async (e) => {
        e.preventDefault()
        const res = await api.post('/transactions', { amount, type, category, note })
        onAdd(res.data)
        setAmount(''); setNote('')
    }


    return (
        <form onSubmit={submit} className="mb-4 p-4 bg-white rounded shadow">
            <div className="flex gap-2">
                <input required value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount" className="flex-1 p-2 border rounded" />
                <select value={type} onChange={e => setType(e.target.value)} className="p-2 border rounded">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                    <option value="invetment">Investment</option>
                </select>
                <input value={category} onChange={e => setCategory(e.target.value)} placeholder="Category" className="p-2 border rounded" />
            </div>
            <div className="mt-2 flex gap-2">
                <input value={note} onChange={e => setNote(e.target.value)} placeholder="Note" className="flex-1 p-2 border rounded" />
                <button className="px-4 py-2 bg-indigo-600 text-white rounded">Add</button>
            </div>
        </form>
    )
}