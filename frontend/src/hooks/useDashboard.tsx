import { useState, useEffect, useCallback } from 'react';
import api from '../api/instance';
import type {
    Account,
    Category,
    DailyStat,
    MonthChartPoint,
    Transaction,
} from '../types';

export const useDashboard = () => {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [analytics, setAnalytics] = useState<MonthChartPoint[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);

    const [modals, setModals] = useState({
        acc: false,
        trans: false,
        cat: false,
    });

    const loadData = useCallback(async () => {
        try {
            const now = new Date();
            const startStr = new Date(now.getFullYear(), now.getMonth(), 1)
                .toISOString()
                .split('T')[0];
            const endStr = new Date(now.getFullYear(), now.getMonth() + 1, 0)
                .toISOString()
                .split('T')[0];

            const [accs, anls, lastTrans, cats] = await Promise.all([
                api.get<Account[]>('/accounts'),
                api.get<DailyStat[]>(
                    `/analytics/daily?start=${startStr}&end=${endStr}`,
                ),
                api.get<Transaction[]>('/transactions?limit=15'),
                api.get<Category[]>('/categories'),
            ]);

            setAccounts(Array.isArray(accs) ? accs : []);
            setTransactions(Array.isArray(lastTrans) ? lastTrans : []);
            setCategories(Array.isArray(cats) ? cats : []);

            const daysInMonth = new Date(
                now.getFullYear(),
                now.getMonth() + 1,
                0,
            ).getDate();
            const anlsList = Array.isArray(anls) ? anls : [];
            const fullMonthData: MonthChartPoint[] = Array.from(
                { length: daysInMonth },
                (_, i) => {
                    const dayNum = i + 1;
                    const found = anlsList.find(
                        (d) => new Date(d.date).getDate() === dayNum,
                    );
                    return {
                        day: dayNum,
                        expense: found
                            ? Math.abs(Number(found.expense || 0))
                            : 0,
                        income: found
                            ? Math.abs(Number(found.income || 0))
                            : 0,
                    };
                },
            );
            setAnalytics(fullMonthData);
        } catch (err) {
            console.error('Dashboard Load Error:', err);
        }
    }, []);

    useEffect(() => {
        const id = window.setTimeout(() => {
            void loadData();
        }, 0);
        return () => window.clearTimeout(id);
    }, [loadData]);

    return {
        state: { accounts, analytics, transactions, categories, modals },
        setModals,
        loadData,
    };
};
