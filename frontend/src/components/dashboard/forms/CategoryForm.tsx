import { useState } from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import api from '../../../api/instance';

export const CategoryForm = ({ onSuccess }: { onSuccess: () => void }) => {
    const [name, setName] = useState('');
    const [type, setType] = useState('EXPENSE');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return;
        await api.post('/categories', { name, type });
        onSuccess();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <input
                placeholder="Название категории"
                className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-medium border-2 border-transparent focus:border-indigo-100 transition-all"
                onChange={e => setName(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-3">
                <button
                    type="button"
                    onClick={() => setType('EXPENSE')}
                    className={`p-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${type === 'EXPENSE' ? 'bg-red-500 text-white shadow-lg shadow-red-100' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                >
                    <ArrowDownLeft size={18} /> Расход
                </button>
                <button
                    type="button"
                    onClick={() => setType('INCOME')}
                    className={`p-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${type === 'INCOME' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                >
                    <ArrowUpRight size={18} /> Доход
                </button>
            </div>

            <button type="submit" className="w-full bg-indigo-600 text-white p-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg">
                Создать категорию
            </button>
        </form>
    );
};