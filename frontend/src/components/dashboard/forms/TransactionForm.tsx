import { useState } from 'react';
import api from '../../../api/instance';
import type { Account, Category } from '../../../types';

interface Props {
    accounts: Account[];
    categories: Category[];
    onSuccess: () => void;
}

export const TransactionForm = ({ accounts, categories, onSuccess }: Props) => {
    const [form, setForm] = useState({
        accountId: '',
        categoryId: '',
        amount: '',
        description: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.accountId || !form.categoryId || !form.amount) return alert('Заполните поля');

        await api.post('/transactions', {
            ...form,
            amount: Number(form.amount),
            date: new Date().toISOString()
        });
        onSuccess();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <select
                className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-bold text-slate-600 appearance-none border-2 border-transparent focus:border-indigo-100 transition-all"
                onChange={e => setForm({...form, accountId: e.target.value})}
            >
                <option value="">Выберите счет</option>
                {accounts.map(a => <option key={a.id} value={a.id}>{a.name} ({a.balance} ₽)</option>)}
            </select>

            <select
                className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-bold text-slate-600 appearance-none border-2 border-transparent focus:border-indigo-100 transition-all"
                onChange={e => setForm({...form, categoryId: e.target.value})}
            >
                <option value="">Выберите категорию</option>
                {categories.map(c => (
                    <option key={c.id} value={c.id}>
                        {c.type === 'INCOME' ? '💰' : '💸'} {c.name}
                    </option>
                ))}
            </select>

            <input
                type="number"
                placeholder="Сумма"
                className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-medium border-2 border-transparent focus:border-indigo-100 transition-all"
                onChange={e => setForm({...form, amount: e.target.value})}
            />

            <input
                type="text"
                placeholder="Описание (необязательно)"
                className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-medium border-2 border-transparent focus:border-indigo-100 transition-all"
                onChange={e => setForm({...form, description: e.target.value})}
            />

            <button type="submit" className="w-full bg-indigo-600 text-white p-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all active:scale-[0.98] shadow-lg shadow-indigo-100">
                Подтвердить
            </button>
        </form>
    );
};