import type { Transaction } from '../../types';

export const TransactionHistory = ({
    transactions,
}: {
    transactions: Transaction[];
}) => (
    <aside className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col h-[450px]">
        <h2 className="text-xl font-black text-slate-800 mb-6 uppercase italic tracking-tight">История</h2>
        <div className="space-y-6 overflow-y-auto pr-2 flex-1 scrollbar-hide">
            {transactions.map(t => (
                <div key={t.id} className="flex justify-between items-center">
                    <div className="min-w-0">
                        <p className="font-bold text-slate-800 truncate">{t.description || 'Операция'}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase italic">{t.category?.name || 'Без категории'}</p>
                    </div>
                    <p className={`font-black whitespace-nowrap ml-4 ${t.category?.type === 'INCOME' ? 'text-emerald-500' : 'text-red-500'}`}>
                        {t.category?.type === 'INCOME' ? '+' : '-'}{new Intl.NumberFormat('ru-RU').format(Math.abs(t.amount))}
                    </p>
                </div>
            ))}
        </div>
    </aside>
);