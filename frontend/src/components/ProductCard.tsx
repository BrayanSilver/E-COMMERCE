'use client';

import Link from 'next/link';
import { Product } from '@/lib/types';
import { imageUrl } from '@/lib/api';

interface Props {
  product: Product;
  onAdd?: (id: string) => void;
  adding?: boolean;
}

export function ProductCard({ product, onAdd, adding }: Props) {
  return (
    <article className="card flex flex-col overflow-hidden transition hover:border-neutral-600">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-neutral-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl(product.image)}
            alt={product.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/products/p1.svg';
            }}
          />
          {product.stock <= 5 && product.stock > 0 && (
            <span className="absolute right-2 top-2 rounded bg-amber-500/90 px-2 py-0.5 text-xs font-medium text-black">
              Últimas unidades
            </span>
          )}
          {product.stock === 0 && (
            <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-sm font-medium">
              Esgotado
            </span>
          )}
        </div>
        <p className="text-xs text-neutral-500">{product.category}</p>
        <h3 className="mt-1 font-semibold leading-tight">{product.name}</h3>
        <p className="mt-2 text-lg font-bold text-brand-500">
          {product.price.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </p>
      </Link>
      {onAdd && (
        <button
          className="btn-primary mt-4 w-full"
          disabled={product.stock === 0 || adding}
          onClick={() => onAdd(product.id)}
        >
          {adding ? 'Adicionando...' : 'Adicionar ao carrinho'}
        </button>
      )}
    </article>
  );
}
