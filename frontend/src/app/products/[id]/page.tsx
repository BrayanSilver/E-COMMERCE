'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, imageUrl } from '@/lib/api';
import { Product } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (id) api<Product>(`/products/${id}`).then(setProduct);
  }, [id]);

  if (!product) {
    return <p className="text-neutral-400">Carregando...</p>;
  }

  const addToCart = async () => {
    if (!user) {
      router.push('/login');
      return;
    }
    setLoading(true);
    try {
      await api('/cart/items', {
        method: 'POST',
        body: JSON.stringify({ productId: product.id, quantity: qty }),
      });
      router.push('/cart');
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="aspect-square overflow-hidden rounded-xl bg-neutral-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl(product.image)}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div>
        <p className="text-sm text-neutral-500">{product.category}</p>
        <h1 className="mt-1 text-3xl font-bold">{product.name}</h1>
        <p className="mt-4 text-2xl font-bold text-brand-500">
          {product.price.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </p>
        <p className="mt-2 text-sm text-neutral-400">
          Estoque: {product.stock} un.
        </p>
        <p className="mt-6 leading-relaxed text-neutral-300">
          {product.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <label className="text-sm text-neutral-400">
            Qtd
            <input
              type="number"
              min={1}
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="input ml-2 w-20"
            />
          </label>
          <button
            className="btn-primary"
            disabled={product.stock === 0 || loading}
            onClick={addToCart}
          >
            {loading ? '...' : 'Comprar'}
          </button>
          <Link href="/" className="btn-secondary">
            Voltar
          </Link>
        </div>
      </div>
    </div>
  );
}
