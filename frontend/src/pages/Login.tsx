import { useState } from 'react';
import { isAxiosError } from 'axios';
import api from '../api/instance';
import type { AuthTokenResponse } from '../types';

export const Login = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [form, setForm] = useState({ email: '', password: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = isRegister ? '/auth/register' : '/auth/login';
        try {
            const res = await api.post<AuthTokenResponse>(url, form);

            if (res.access_token) {
                localStorage.setItem('token', res.access_token);
                window.location.href = '/dashboard';
            }
        } catch (err: unknown) {
            const message = isAxiosError(err)
                ? String(
                      (err.response?.data as { message?: string } | undefined)
                          ?.message ?? 'Ошибка авторизации',
                  )
                : 'Ошибка авторизации';
            alert(message);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-xl border border-gray-100">
                <div className="text-center">
                    <h2 className="text-3xl font-black text-blue-600 tracking-tight">
                        {isRegister ? 'СОЗДАТЬ АККАУНТ' : 'С ВОЗВРАЩЕНИЕМ'}
                    </h2>
                    <p className="mt-2 text-gray-500 text-sm">Введите ваши данные для доступа</p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <input
                            type="email"
                            placeholder="Email"
                            required
                            className="w-full rounded-2xl bg-gray-50 p-4 outline-none ring-blue-500 focus:ring-2 transition-all"
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                        <input
                            type="password"
                            placeholder="Пароль"
                            required
                            className="w-full rounded-2xl bg-gray-50 p-4 outline-none ring-blue-500 focus:ring-2 transition-all"
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                    </div>
                    <button className="w-full rounded-2xl bg-blue-600 p-4 font-bold text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                        {isRegister ? 'Зарегистрироваться' : 'Войти'}
                    </button>
                </form>
                <button
                    onClick={() => setIsRegister(!isRegister)}
                    className="w-full text-center text-sm text-gray-400 hover:text-blue-500 transition-colors"
                >
                    {isRegister ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Регистрация'}
                </button>
            </div>
        </div>
    );
};