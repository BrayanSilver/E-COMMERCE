'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register, user } = useAuth();
  const router = useRouter();

  if (user) {
    router.replace('/');
    return null;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao autenticar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-bold">
        {mode === 'login' ? 'Entrar' : 'Criar conta'}
      </h1>
      <p className="mt-1 text-sm text-neutral-400">
        Demo: admin@shop.com / admin123 · user@shop.com / user123
      </p>

      <form onSubmit={handleSubmit} className="card mt-6 space-y-4">
        {mode === 'register' && (
          <div>
            <label className="mb-1 block text-sm text-neutral-400">Nome</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}
        <div>
          <label className="mb-1 block text-sm text-neutral-400">E-mail</label>
          <input
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-neutral-400">Senha</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Cadastrar'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-neutral-400">
        {mode === 'login' ? (
          <>
            Não tem conta?{' '}
            <button
              type="button"
              className="text-brand-500 hover:underline"
              onClick={() => setMode('register')}
            >
              Cadastre-se
            </button>
          </>
        ) : (
          <>
            Já tem conta?{' '}
            <button
              type="button"
              className="text-brand-500 hover:underline"
              onClick={() => setMode('login')}
            >
              Entrar
            </button>
          </>
        )}
      </p>

      <p className="mt-4 text-center">
        <Link href="/" className="text-sm text-neutral-500 hover:text-white">
          ← Voltar à loja
        </Link>
      </p>
    </div>
  );
}
