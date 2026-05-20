'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export function Header() {
  const { user, logout, isAdmin, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#0f0f0f]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-brand-500">
          TechShop
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:text-brand-500">
            Loja
          </Link>
          <Link href="/cart" className="hover:text-brand-500">
            Carrinho
          </Link>
          {user && (
            <Link href="/orders" className="hover:text-brand-500">
              {isAdmin ? 'Pedidos (loja)' : 'Pedidos'}
            </Link>
          )}
          {isAdmin && (
            <Link href="/admin" className="font-medium text-amber-400 hover:text-amber-300">
              Painel Admin
            </Link>
          )}
          {!loading && (
            <>
              {user ? (
                <div className="flex items-center gap-3">
                  <Link
                    href="/perfil"
                    className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-2 py-1 hover:border-brand-500"
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                        isAdmin
                          ? 'bg-amber-500/30 text-amber-300'
                          : 'bg-brand-500/30 text-brand-400'
                      }`}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                    <span className="hidden flex-col sm:flex">
                      <span className="text-xs text-white">
                        {user.name.split(' ')[0]}
                      </span>
                      <span
                        className={`text-[10px] uppercase ${
                          isAdmin ? 'text-amber-400' : 'text-neutral-500'
                        }`}
                      >
                        {isAdmin ? 'Admin' : 'Cliente'}
                      </span>
                    </span>
                  </Link>
                  <button onClick={logout} className="btn-secondary text-xs">
                    Sair
                  </button>
                </div>
              ) : (
                <Link href="/login" className="btn-primary text-xs">
                  Entrar
                </Link>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
