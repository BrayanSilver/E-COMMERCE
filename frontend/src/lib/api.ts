const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

export async function api<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    ...(options.body instanceof FormData
      ? {}
      : { 'Content-Type': 'application/json' }),
    ...(options.headers || {}),
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || 'Erro na requisição');
  }

  if (res.status === 204) return {} as T;
  return res.json();
}

const FRONTEND_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export function imageUrl(path: string): string {
  if (!path) return `${FRONTEND_URL}/products/p1.svg`;
  if (path.startsWith('http')) return path;
  // Imagens estáticas do catálogo (pasta public do Next.js)
  if (path.startsWith('/products/')) return path;
  // Uploads feitos pelo admin (servidos pela API)
  if (path.startsWith('/uploads/')) return `${API_URL}${path}`;
  return `${API_URL}${path}`;
}

export { API_URL };
