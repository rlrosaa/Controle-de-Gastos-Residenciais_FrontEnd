/**
 * Configuração da aplicação
 * Como só executa localmente, usa configurações fixas
 */

const env = {

    //URL base da API REST
  apiBaseUrl: 'http://localhost:5000',
  
  /**
   * Timeout para requisições HTTP (em milissegundos)
   */
  apiTimeout: 30000,
  
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const;

export default env;
