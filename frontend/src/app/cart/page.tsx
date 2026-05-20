'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, imageUrl } from '@/lib/api';
import { Cart } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const load = () =>
    api<Cart>('/cart')
      .then(setCart)
      .finally(() => setLoading(false));

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    load();
  }, [user, authLoading, router]);

  const updateQty = async (productId: string, quantity: number) => {
    const updated = await api<Cart>(`/cart/items/${productId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    });
    setCart(updated);
  };

  const remove = async (productId: string) => {
    const updated = await api<Cart>(`/cart/items/${productId}`, {
      method: 'DELETE',
    });
    setCart(updated);
  };

  if (loading || !cart) {
    return <p className="text-neutral-400">Carregando carrinho...</p>;
  }

  if (!cart.items.length) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Carrinho vazio</h1>
        <Link href="/" className="btn-primary mt-6 inline-block">
          Ver produtos
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Carrinho</h1>
      <div className="space-y-4">
        {cart.items.map((item) => (
          <div
            key={item.productId}
            className="card flex flex-wrap items-center gap-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl(item.image)}
              alt={item.name}
              className="h-20 w-20 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-neutral-400">
                {item.price.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}{' '}
                · estoque {item.stock}
              </p>
            </div>
            <input
              type="number"
              min={1}
              max={item.stock}
              value={item.quantity}
              onChange={(e) =>
                updateQty(item.productId, Number(e.target.value))
              }
              className="input w-16"
            />
            <p className="w-24 text-right font-semibold">
              {item.subtotal.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </p>
            <button
              className="text-sm text-red-400 hover:underline"
              onClick={() => remove(item.productId)}
            >
              Remover
            </button>
          </div>
        ))}
      </div>

      <div className="card mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xl font-bold">
          Total:{' '}
          {cart.total.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </p>
        <Link href="/checkout" className="btn-primary">
          Finalizar compra
        </Link>
      </div>
    </div>
  );
}
