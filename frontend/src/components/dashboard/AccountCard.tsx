import { CreditCard } from 'lucide-react';
import type { Account } from '../../types';

export const AccountCard = ({ acc }: { acc: Account }) => (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm transition-transform hover:scale-[1.02]">
        <div className="flex justify-between items-start mb-6">
            <div className="p-4 bg-slate-50 rounded-2xl text-slate-400"><CreditCard /></div>
            <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded-lg uppercase">RUB</span>
        </div>
        <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">{acc.name}</h3>
        <p className="text-3xl font-black text-slate-900 mt-1 tabular-nums">
            {new Intl.NumberFormat('ru-RU').format(acc.balance)} ₽
        </p>
    </div>
);