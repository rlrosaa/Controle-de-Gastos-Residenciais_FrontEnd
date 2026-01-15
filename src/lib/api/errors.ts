/**
 * Erros customizados da aplicação
 */

/**
 * Erro retornado pela API
 */
export interface ApiError {
  status: number;
  message: string;
  timestamp: string;
}

/**
 * Erro de rede (sem conexão, timeout, etc)
 */
export class NetworkError extends Error {
  constructor(message: string = 'Erro de conexão com o servidor') {
    super(message);
    this.name = 'NetworkError';
  }
}

/**
 * Erro de validação (client-side ou server-side)
 */
export class ValidationError extends Error {
  public fields?: Record<string, string>;

  constructor(message: string, fields?: Record<string, string>) {
    super(message);
    this.name = 'ValidationError';
    this.fields = fields;
  }
}

/**
 * Erro de recurso não encontrado (404)
 */
export class NotFoundError extends Error {
  constructor(resource: string, id: number | string) {
    super(`${resource} com id ${id} não encontrado(a)`);
    this.name = 'NotFoundError';
  }
}

/**
 * Erro de autorização (401/403)
 */
export class AuthorizationError extends Error {
  constructor(message: string = 'Você não tem permissão para esta ação') {
    super(message);
    this.name = 'AuthorizationError';
  }
}
