'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, API_URL, imageUrl } from '@/lib/api';
import { Order, Product } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';

const emptyProduct = {
  name: '',
  description: '',
  price: 0,
  stock: 0,
  category: '',
  image: '',
};

export default function AdminPage() {
  const [tab, setTab] = useState<'products' | 'orders'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const { user, isAdmin, loading } = useAuth();
  const router = useRouter();

  const load = () => {
    api<Product[]>('/products').then(setProducts);
    api<Order[]>('/orders').then(setOrders);
  };

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    if (!isAdmin) {
      router.push('/');
      return;
    }
    load();
  }, [user, isAdmin, loading, router]);

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/upload/image`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (!res.ok) throw new Error('Falha no upload');
      const data = await res.json();
      setForm((f) => ({ ...f, image: data.url }));
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro no upload');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api(`/products/${editingId}`, {
          method: 'PATCH',
          body: JSON.stringify(form),
        });
      } else {
        await api('/products', {
          method: 'POST',
          body: JSON.stringify(form),
        });
      }
      setForm(emptyProduct);
      setEditingId(null);
      load();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erro ao salvar');
    }
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      category: p.category,
      image: p.image,
    });
  };

  const removeProduct = async (id: string) => {
    if (!confirm('Remover produto?')) return;
    await api(`/products/${id}`, { method: 'DELETE' });
    load();
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    await api(`/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    load();
  };

  if (loading || !isAdmin) {
    return <p className="text-neutral-400">Carregando painel...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-amber-400">Painel Admin</h1>
      <div className="mt-4 flex gap-2">
        <button
          className={`btn-secondary ${tab === 'products' ? 'border-amber-500' : ''}`}
          onClick={() => setTab('products')}
        >
          Produtos & Estoque
        </button>
        <button
          className={`btn-secondary ${tab === 'orders' ? 'border-amber-500' : ''}`}
          onClick={() => setTab('orders')}
        >
          Pedidos
        </button>
      </div>

      {tab === 'products' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="card space-y-3">
            <h2 className="font-semibold">
              {editingId ? 'Editar produto' : 'Novo produto'}
            </h2>
            <input
              className="input"
              placeholder="Nome"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <textarea
              className="input"
              placeholder="Descrição"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                className="input"
                placeholder="Preço"
                value={form.price || ''}
                onChange={(e) =>
                  setForm({ ...form, price: Number(e.target.value) })
                }
                required
                min={0}
                step={0.01}
              />
              <input
                type="number"
                className="input"
                placeholder="Estoque"
                value={form.stock || ''}
                onChange={(e) =>
                  setForm({ ...form, stock: Number(e.target.value) })
                }
                required
                min={0}
              />
            </div>
            <input
              className="input"
              placeholder="Categoria"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
            <div>
              <label className="mb-1 block text-sm text-neutral-400">
                Upload de imagem
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUpload(f);
                }}
                disabled={uploading}
              />
              {form.image && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={imageUrl(form.image)}
                  alt="Preview"
                  className="mt-2 h-24 w-24 rounded object-cover"
                />
              )}
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary flex-1">
                {editingId ? 'Salvar' : 'Criar'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyProduct);
                  }}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3">
            <h2 className="font-semibold">Catálogo ({products.length})</h2>
            {products.map((p) => (
              <div
                key={p.id}
                className="card flex flex-wrap items-center gap-3 text-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl(p.image)}
                  alt={p.name}
                  className="h-14 w-14 rounded object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-neutral-400">
                    {p.price.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}{' '}
                    · estoque:{' '}
                    <span
                      className={
                        p.stock <= 5 ? 'text-amber-400' : 'text-green-400'
                      }
                    >
                      {p.stock}
                    </span>
                  </p>
                </div>
                <button className="btn-secondary text-xs" onClick={() => startEdit(p)}>
                  Editar
                </button>
                <button
                  className="text-xs text-red-400 hover:underline"
                  onClick={() => removeProduct(p.id)}
                >
                  Excluir
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="card text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-medium">{order.userName}</p>
                  <p className="text-neutral-500">
                    {new Date(order.createdAt).toLocaleString('pt-BR')} · #
                    {order.id.slice(0, 8)}
                  </p>
                </div>
                <select
                  className="input w-auto"
                  value={order.status}
                  onChange={(e) =>
                    updateOrderStatus(
                      order.id,
                      e.target.value as Order['status'],
                    )
                  }
                >
                  <option value="pending">Pendente</option>
                  <option value="paid">Pago</option>
                  <option value="failed">Falhou</option>
                  <option value="shipped">Enviado</option>
                </select>
              </div>
              <p className="mt-2 text-neutral-400">{order.shippingAddress}</p>
              <p className="mt-1 font-semibold">
                {order.total.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
