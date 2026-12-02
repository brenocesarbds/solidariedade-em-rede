const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333';

export async function apiFetch<T>(
    path: string,
    init?: RequestInit & { token?: string },
): Promise<T> {
    const { token, headers, ...rest } = init ?? {};

    const response = await fetch(`${API_URL}${path}`, {
        ...rest,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...headers,
        },
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const message = Array.isArray(errorBody?.message)
            ? errorBody.message[0]
            : errorBody?.message ?? `Erro na API (${response.status})`;
        throw new Error(message);
    }

    return response.json() as Promise<T>;
}