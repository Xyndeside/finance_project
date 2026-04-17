export type CategoryType = 'INCOME' | 'EXPENSE';

export type Account = {
    id: string;
    name: string;
    balance: number;
};

export type Category = {
    id: string;
    name: string;
    type: CategoryType;
};

export type Transaction = {
    id: string;
    amount: number;
    description?: string | null;
    category?: Category | null;
};

export type DailyStat = {
    date: string;
    income: number;
    expense: number;
};

export type MonthChartPoint = {
    day: number;
    income: number;
    expense: number;
};

export type AuthTokenResponse = {
    access_token: string;
};
