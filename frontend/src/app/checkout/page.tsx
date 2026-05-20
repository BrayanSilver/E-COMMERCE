'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Cart, Order, PaymentMethod } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';

interface CheckoutResult {
  order: Order;
  payment: { success: boolean; message: string; paymentId: string };
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [address, setAddress] = useState('');
  const [method, setMethod] = useState<PaymentMethod>('pix');
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [loading, setLoading] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    api<Cart>('/cart').then((c) => {
      if (!c.items.length) router.push('/cart');
      setCart(c);
    });
  }, [user, authLoading, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api<CheckoutResult>('/orders/checkout', {
        method: 'POST',
        body: JSON.stringify({
          shippingAddress: address,
          paymentMethod: method,
        }),
      });
      setResult(res);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erro no checkout');
    } finally {
      setLoading(false);
    }
  };

  if (!cart) return <p className="text-neutral-400">Carregando...</p>;

  if (result) {
    return (
      <div className="card mx-auto max-w-lg text-center">
        <div
          className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-2xl ${
            result.payment.success
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          }`}
        >
          {result.payment.success ? '✓' : '✕'}
        </div>
        <h1 className="text-2xl font-bold">
          {result.payment.success ? 'Pedido confirmado!' : 'Pagamento recusado'}
        </h1>
        <p className="mt-2 text-neutral-400">{result.payment.message}</p>
        <p className="mt-4 text-sm">
          Pedido <strong>{result.order.id.slice(0, 8)}</strong> ·{' '}
          {result.order.total.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/orders" className="btn-primary">
            Meus pedidos
          </Link>
          <Link href="/" className="btn-secondary">
            Continuar comprando
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Checkout (simulado)</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card">
          <h2 className="mb-3 font-semibold">Endereço de entrega</h2>
          <textarea
            className="input min-h-[80px]"
            placeholder="Rua, número, bairro, cidade - UF, CEP"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            minLength={10}
          />
        </div>

        <div className="card">
          <h2 className="mb-3 font-semibold">Forma de pagamento</h2>
          <div className="space-y-2">
            {(
              [
                ['pix', 'PIX (aprovação instantânea)'],
                ['credit_card', 'Cartão de crédito'],
                ['boleto', 'Boleto bancário'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-[var(--border)] p-3 hover:border-brand-500"
              >
                <input
                  type="radio"
                  name="payment"
                  value={value}
                  checked={method === value}
                  onChange={() => setMethod(value)}
                />
                {label}
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-amber-500/90">
            Simulação: pedidos acima de R$ 5.000 no cartão são recusados.
          </p>
        </div>

        <div className="card flex justify-between">
          <span className="text-lg font-bold">Total</span>
          <span className="text-lg font-bold text-brand-500">
            {cart.total.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </span>
        </div>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? 'Processando...' : 'Pagar agora (fake)'}
        </button>
      </form>
    </div>
  );
}
