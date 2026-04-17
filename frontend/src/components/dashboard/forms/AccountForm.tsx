import { useState } from 'react';
import api from '../../../api/instance';

export const AccountForm = ({ onSuccess }: { onSuccess: () => void }) => {
    const [name, setName] = useState('');
    const [balance, setBalance] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return;
        await api.post('/accounts', {
            name,
            balance: Number(balance) || 0,
            currency: 'RUB'
        });
        onSuccess();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Имя счета</label>
                <input
                    placeholder="Напр: Карта Tinkoff"
                    className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-medium border-2 border-transparent focus:border-indigo-100 transition-all"
                    onChange={e => setName(e.target.value)}
                />
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Начальный баланс</label>
                <input
                    type="number"
                    placeholder="0.00"
                    className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-medium border-2 border-transparent focus:border-indigo-100 transition-all"
                    onChange={e => setBalance(e.target.value)}
                />
            </div>

            <button type="submit" className="w-full bg-slate-900 text-white p-5 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 transition-all mt-4">
                Открыть счет
            </button>
        </form>
    );
};