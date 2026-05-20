'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Order, Product } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';

export default function PerfilPage() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    api<Order[]>('/orders').then(setOrders);
    if (user.role === 'admin') {
      api<Product[]>('/products').then(setProducts);
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return <p className="text-neutral-400">Carregando...</p>;
  }

  const myOrders = isAdmin ? orders : orders.filter((o) => o.userId === user.id);
  const totalVendas = orders
    .filter((o) => o.status === 'paid' || o.status === 'shipped')
    .reduce((s, o) => s + o.total, 0);
  const lowStock = products.filter((p) => p.stock <= 5);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="card flex flex-wrap items-center gap-4 border-l-4 border-l-brand-500">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold ${
            isAdmin
              ? 'bg-amber-500/20 text-amber-400'
              : 'bg-brand-500/20 text-brand-500'
          }`}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p className="text-neutral-400">{user.email}</p>
          <span
            className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold uppercase tracking-wide ${
              isAdmin
                ? 'bg-amber-500/20 text-amber-300'
                : 'bg-neutral-700 text-neutral-300'
            }`}
          >
            {isAdmin ? 'Administrador' : 'Cliente'}
          </span>
        </div>
      </div>

      {isAdmin ? (
        <>
          <section className="mt-8">
            <h2 className="mb-4 text-lg font-semibold text-amber-400">
              Painel do administrador
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="card text-center">
                <p className="text-3xl font-bold">{products.length}</p>
                <p className="text-sm text-neutral-400">Produtos no catálogo</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold">{orders.length}</p>
                <p className="text-sm text-neutral-400">Pedidos (todos clientes)</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-green-400">
                  {totalVendas.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                    maximumFractionDigits: 0,
                  })}
                </p>
                <p className="text-sm text-neutral-400">Vendas confirmadas</p>
              </div>
            </div>
          </section>

          {lowStock.length > 0 && (
            <section className="mt-6 card border-amber-500/40">
              <h3 className="font-semibold text-amber-400">Estoque baixo</h3>
              <ul className="mt-2 space-y-1 text-sm text-neutral-300">
                {lowStock.map((p) => (
                  <li key={p.id}>
                    {p.name} — <strong>{p.stock}</strong> un.
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-8 flex flex-wrap gap-3">
            <Link href="/admin" className="btn-primary bg-amber-600 hover:bg-amber-700">
              Gerenciar loja
            </Link>
            <Link href="/orders" className="btn-secondary">
              Ver todos os pedidos
            </Link>
          </section>

          <section className="mt-8">
            <h3 className="mb-3 font-semibold">Últimos pedidos da loja</h3>
            {orders.length === 0 ? (
              <p className="text-neutral-500">Nenhum pedido registrado.</p>
            ) : (
              <div className="space-y-3">
                {orders.slice(0, 5).map((o) => (
                  <div key={o.id} className="card text-sm">
                    <p className="font-medium">{o.userName}</p>
                    <p className="text-neutral-400">
                      {new Date(o.createdAt).toLocaleString('pt-BR')} ·{' '}
                      {o.total.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      ) : (
        <>
          <section className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="card text-center">
              <p className="text-3xl font-bold">{myOrders.length}</p>
              <p className="text-sm text-neutral-400">Pedidos realizados</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-brand-500">
                {myOrders
                  .reduce((s, o) => s + o.total, 0)
                  .toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                    maximumFractionDigits: 0,
                  })}
              </p>
              <p className="text-sm text-neutral-400">Total em compras</p>
            </div>
          </section>

          <section className="mt-8 flex flex-wrap gap-3">
            <Link href="/orders" className="btn-primary">
              Meus pedidos
            </Link>
            <Link href="/cart" className="btn-secondary">
              Carrinho
            </Link>
            <Link href="/" className="btn-secondary">
              Continuar comprando
            </Link>
          </section>
        </>
      )}
    </div>
  );
}
