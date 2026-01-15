/**
 * Cliente HTTP base para comunicação com a API REST
 * 
 * Implementa:
 * - Configuração centralizada de baseURL e headers
 * - Tratamento de erros HTTP
 * - Serialização/deserialização JSON
 * - Type safety com TypeScript
 */

import env from '@/config/env';
import {
  NetworkError,
  ValidationError,
  NotFoundError,
  AuthorizationError,
  type ApiError,
} from './errors';

class ApiClient {
  private baseUrl: string;
  private timeout: number;

  constructor(baseUrl: string, timeout: number) {
    this.baseUrl = baseUrl;
    this.timeout = timeout;
  }

  /**
   * Realiza uma requisição HTTP genérica
   */
  async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    const config: RequestInit = {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw await this.handleErrorResponse(response);
      }

      // Endpoints DELETE podem retornar 200/204 sem body
      if (
        response.status === 204 ||
        (options?.method === 'DELETE' && response.status === 200)
      ) {
        return {} as T;
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new NetworkError('Tempo limite de requisição excedido');
        }
        // Re-throw errors customizados
        throw error;
      }

      throw new NetworkError('Erro desconhecido ao conectar com o servidor');
    }
  }

  /**
   * Converte resposta HTTP de erro em exceção tipada
   */
  private async handleErrorResponse(response: Response): Promise<Error> {
    let errorMessage: string;

    try {
      const errorBody = await response.text();
      errorMessage = errorBody || response.statusText;
    } catch {
      errorMessage = response.statusText;
    }

    const apiError: ApiError = {
      status: response.status,
      message: errorMessage,
      timestamp: new Date().toISOString(),
    };

    // Log do erro em desenvolvimento
    if (env.isDevelopment) {
      console.error('API Error:', apiError);
    }

    // Mapear status HTTP para exceções específicas
    switch (response.status) {
      case 400:
        return new ValidationError(errorMessage);
      case 401:
      case 403:
        return new AuthorizationError(errorMessage);
      case 404:
        return new NotFoundError('Recurso', 'desconhecido');
      case 500:
      case 502:
      case 503:
        return new NetworkError('Erro interno do servidor');
      default:
        return new Error(errorMessage);
    }
  }

  /**
   * Método GET
   */
  get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  /**
   * Método POST
   */
  post<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * Método PUT
   */
  put<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  /**
   * Método DELETE
   */
  delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

/**
 * Instância singleton do cliente API
 * Configurada com baseURL e timeout das variáveis de ambiente
 */
export const apiClient = new ApiClient(env.apiBaseUrl, env.apiTimeout);
