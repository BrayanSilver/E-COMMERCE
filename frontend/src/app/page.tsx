'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Product } from '@/lib/types';
import { ProductCard } from '@/components/ProductCard';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState('');
  const [adding, setAdding] = useState<string | null>(null);
  const [error, setError] = useState('');
  const { user, isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    api<Product[]>('/products')
      .then(setProducts)
      .catch(() => setError('Não foi possível carregar os produtos. Verifique se o backend está rodando.'));
  }, []);

  const categories = [...new Set(products.map((p) => p.category))];

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(filter.toLowerCase()) ||
      p.category.toLowerCase().includes(filter.toLowerCase()),
  );

  const handleAdd = async (productId: string) => {
    if (!user) {
      router.push('/login');
      return;
    }
    setAdding(productId);
    try {
      await api('/cart/items', {
        method: 'POST',
        body: JSON.stringify({ productId, quantity: 1 }),
      });
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro ao adicionar');
    } finally {
      setAdding(null);
    }
  };

  return (
    <div>
      {isAdmin && (
        <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-4">
          <div>
            <p className="text-sm font-medium text-amber-300">Modo administrador</p>
            <p className="text-xs text-neutral-400">
              Gerencie produtos, estoque e pedidos de todos os clientes.
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/admin" className="btn-primary bg-amber-600 text-sm hover:bg-amber-700">
              Painel Admin
            </Link>
            <Link href="/perfil" className="btn-secondary text-sm">
              Meu perfil
            </Link>
          </div>
        </section>
      )}
      <section className="mb-10 rounded-2xl bg-gradient-to-r from-brand-700 to-brand-500 p-8 md:p-12">
        <h1 className="text-3xl font-bold md:text-4xl">Tecnologia que inspira</h1>
        <p className="mt-2 max-w-xl text-white/90">
          E-commerce demo com carrinho, login, checkout simulado, painel admin e controle de estoque.
        </p>
      </section>

      <div className="mb-6 flex flex-wrap gap-3">
        <input
          className="input max-w-xs"
          placeholder="Buscar produtos..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          <button
            className={`btn-secondary text-xs ${!filter ? 'border-brand-500' : ''}`}
            onClick={() => setFilter('')}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn-secondary text-xs ${filter === cat ? 'border-brand-500' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="mb-4 text-red-400">{error}</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={handleAdd}
            adding={adding === product.id}
          />
        ))}
      </div>

      {filtered.length === 0 && !error && (
        <p className="text-center text-neutral-500">Nenhum produto encontrado.</p>
      )}
    </div>
  );
}
