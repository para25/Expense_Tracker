import React from 'react'


export default function TransactionList({ txs }) {
    if (!txs.length) return <div className="p-4 bg-white rounded shadow">No transactions yet</div>
    return (
        <div className="mt-4 bg-white rounded shadow">
            {txs.map(tx => (
                <div key={tx.id} className="flex justify-between p-3 border-b">
                    <div>
                        <div className="font-medium">{tx.category} <span className="text-sm text-gray-500">{new Date(tx.date).toLocaleString()}</span></div>
                        {tx.note && <div className="text-sm text-gray-600">{tx.note}</div>}
                    </div>
                    <div className={`font-semibold ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.type === 'income' ? '+' : '-'}₹{tx.amount}
                    </div>
                </div>
            ))}
        </div>
    )
}