import { TrendingUp, LogOut, Tag, Plus } from 'lucide-react';
import { useDashboard } from '../hooks/useDashboard';
import { Modal } from '../components/Modal';
import { AccountCard } from '../components/dashboard/AccountCard';
import { AnalyticsChart } from '../components/dashboard/AnalyticsChart';
import { TransactionHistory } from '../components/dashboard/TransactionHistory';

import { TransactionForm } from '../components/dashboard/forms/TransactionForm';
import { CategoryForm } from '../components/dashboard/forms/CategoryForm';
import { AccountForm } from '../components/dashboard/forms/AccountForm';

export const Dashboard = () => {
    const { state, setModals, loadData } = useDashboard();

    return (
        <div className="min-h-screen bg-[#F8FAFC] pb-20 font-sans text-slate-900">
            {/* Навигация */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center sticky top-0 z-30">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                        <TrendingUp className="text-white w-6 h-6" />
                    </div>
                    <span className="font-black text-2xl tracking-tighter uppercase italic">Frelas.Finance</span>
                </div>
                <button
                    onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                >
                    <LogOut size={24} />
                </button>
            </nav>

            <main className="max-w-6xl mx-auto px-6 mt-10 space-y-10">
                {/* Заголовок и кнопки управления */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-black tracking-tight uppercase italic">Управление</h1>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setModals(m => ({...m, trans: true}))}
                                className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-indigo-100 flex items-center gap-2 hover:bg-indigo-700 transition-all active:scale-95"
                            >
                                <Plus size={20} /> Новая операция
                            </button>
                            <button
                                onClick={() => setModals(m => ({...m, cat: true}))}
                                className="bg-white border border-slate-200 text-slate-600 px-6 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center gap-2"
                            >
                                <Tag size={20} /> Категории
                            </button>
                        </div>
                    </div>
                    <button
                        onClick={() => setModals(m => ({...m, acc: true}))}
                        className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all"
                    >
                        + Новый счет
                    </button>
                </header>

                {/* Секция счетов */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {state.accounts.map(acc => (
                        <AccountCard key={acc.id} acc={acc} />
                    ))}
                </section>

                {/* График и История */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <AnalyticsChart data={state.analytics} />
                    <TransactionHistory transactions={state.transactions} />
                </div>
            </main>

            {/* --- Секция Модальных окон --- */}

            {state.modals.trans && (
                <Modal title="Новая операция" onClose={() => setModals(m => ({...m, trans: false}))}>
                    <TransactionForm
                        accounts={state.accounts}
                        categories={state.categories}
                        onSuccess={() => { setModals(m => ({...m, trans: false})); loadData(); }}
                    />
                </Modal>
            )}

            {state.modals.cat && (
                <Modal title="Новая категория" onClose={() => setModals(m => ({...m, cat: false}))}>
                    <CategoryForm
                        onSuccess={() => { setModals(m => ({...m, cat: false})); loadData(); }}
                    />
                </Modal>
            )}

            {state.modals.acc && (
                <Modal title="Новый счет" onClose={() => setModals(m => ({...m, acc: false}))}>
                    <AccountForm
                        onSuccess={() => { setModals(m => ({...m, acc: false})); loadData(); }}
                    />
                </Modal>
            )}
        </div>
    );
};