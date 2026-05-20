'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Order } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';

const statusLabel: Record<string, string> = {
  pending: 'Pendente',
  paid: 'Pago',
  failed: 'Falhou',
  shipped: 'Enviado',
};

const statusColor: Record<string, string> = {
  pending: 'text-amber-400',
  paid: 'text-green-400',
  failed: 'text-red-400',
  shipped: 'text-blue-400',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const { user, isAdmin, loading: authLoading } = useAuth();
  const router = useRouter();

  const load = () => api<Order[]>('/orders').then(setOrders);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    load();
  }, [user, authLoading, router]);

  const updateStatus = async (id: string, status: Order['status']) => {
    await api(`/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    load();
  };

  const displayed = isAdmin
    ? orders
    : orders.filter((o) => o.userId === user?.id);

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">
        {isAdmin ? 'Todos os pedidos da loja' : 'Meus pedidos'}
      </h1>
      {isAdmin && (
        <p className="mb-6 text-sm text-amber-400/90">
          Visão de administrador — você vê pedidos de todos os clientes e pode
          alterar o status.
        </p>
      )}

      {displayed.length === 0 ? (
        <p className="text-neutral-400">Nenhum pedido ainda.</p>
      ) : (
        <div className="space-y-4">
          {displayed.map((order) => (
            <article key={order.id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  {isAdmin && (
                    <p className="font-medium text-amber-300">{order.userName}</p>
                  )}
                  <p className="font-mono text-xs text-neutral-500">
                    #{order.id.slice(0, 8)}
                  </p>
                  <p className="text-sm text-neutral-400">
                    {new Date(order.createdAt).toLocaleString('pt-BR')}
                  </p>
                </div>
                {isAdmin ? (
                  <select
                    className="input w-auto text-sm"
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(order.id, e.target.value as Order['status'])
                    }
                  >
                    <option value="pending">Pendente</option>
                    <option value="paid">Pago</option>
                    <option value="failed">Falhou</option>
                    <option value="shipped">Enviado</option>
                  </select>
                ) : (
                  <span
                    className={`text-sm font-medium ${statusColor[order.status]}`}
                  >
                    {statusLabel[order.status]}
                  </span>
                )}
              </div>
              <ul className="mt-3 space-y-1 text-sm text-neutral-300">
                {order.items.map((i) => (
                  <li key={i.productId}>
                    {i.quantity}x {i.name}
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-semibold">
                {order.total.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}{' '}
                · {order.paymentMethod.toUpperCase()}
              </p>
              {isAdmin && (
                <p className="mt-2 text-xs text-neutral-500">
                  {order.shippingAddress}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      <div className="mt-8 flex gap-3">
        {isAdmin && (
          <Link href="/admin" className="btn-primary bg-amber-600 hover:bg-amber-700">
            Painel Admin
          </Link>
        )}
        <Link href="/" className="btn-secondary">
          Voltar à loja
        </Link>
      </div>
    </div>
  );
}
