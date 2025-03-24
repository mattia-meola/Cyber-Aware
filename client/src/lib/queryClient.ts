import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

// Tipo per le opzioni della richiesta API
interface ApiRequestOptions {
  method: string;
  body?: string;
  headers?: Record<string, string>;
  credentials?: RequestCredentials;
}

/**
 * Funzione per fare richieste API
 * 
 * @param endpoint - L'URL dell'endpoint o oggetto con opzioni
 * @param options - Opzioni della richiesta (optional se endpoint è un oggetto)
 * @returns Promise con la risposta
 */
export async function apiRequest(
  endpoint: string | ApiRequestOptions,
  options?: ApiRequestOptions
): Promise<Response> {
  let url: string;
  let requestOptions: RequestInit;

  if (typeof endpoint === 'string') {
    url = endpoint;
    requestOptions = {
      method: options?.method || 'GET',
      headers: {
        ...(options?.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options?.headers || {})
      },
      body: options?.body,
      credentials: options?.credentials || 'include'
    };
  } else {
    url = endpoint.method;
    requestOptions = {
      method: 'GET',
      headers: {
        ...(endpoint.body ? { 'Content-Type': 'application/json' } : {}),
        ...(endpoint.headers || {})
      },
      body: endpoint.body,
      credentials: endpoint.credentials || 'include'
    };
  }

  const res = await fetch(url, requestOptions);
  await throwIfResNotOk(res);
  return res;
}

// Definisci un tipo per il comportamento su errore 401
type UnauthorizedBehavior = "returnNull" | "throw";

// Estendi le opzioni di query per includere il comportamento su 401
export interface ExtendedQueryOptions {
  on401?: UnauthorizedBehavior;
}

// Funzione per ottenere una funzione di query con gestione personalizzata degli errori 401
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const res = await fetch(queryKey[0] as string, {
      credentials: "include",
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

// Client di query con opzioni predefinite
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
