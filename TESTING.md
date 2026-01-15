# Testes Unitários

Este projeto utiliza **Vitest** e **React Testing Library (RTL)** para testes unitários.

## 🛠️ Tecnologias de Teste

- **Vitest**: Framework de testes rápido e moderno
- **React Testing Library**: Biblioteca para testar componentes React
- **@testing-library/user-event**: Simulação de interações do usuário
- **@testing-library/jest-dom**: Matchers customizados para asserções DOM

## 📁 Estrutura de Testes

```
src/
├── test/
│   ├── setup.ts              # Configuração global dos testes
│   └── test-utils.tsx        # Utilitários customizados (render com providers)
├── components/
│   └── ui/
│       ├── DataTable.test.tsx
│       ├── ErrorMessage.test.tsx
│       ├── LoadingSpinner.test.tsx
│       ├── PageHeader.test.tsx
│       └── StatsCard.test.tsx
├── domain/
│   └── rules/
│       └── transacao-validator.test.ts
└── utils/
    └── format.test.ts
```

## 🚀 Comandos

### Executar testes em modo watch
```bash
npm test
```

### Executar testes com interface UI
```bash
npm run test:ui
```

### Executar testes com cobertura
```bash
npm run test:coverage
```

## 📝 Convenções de Testes

### Nomenclatura
- Arquivos de teste: `*.test.ts` ou `*.test.tsx`
- Use `describe` para agrupar testes relacionados
- Use `it` ou `test` para casos de teste individuais

### Exemplo de Estrutura

```typescript
describe('ComponentName', () => {
  it('deve fazer algo específico', () => {
    // Arrange
    // Act
    // Assert
  });
});
```

### Testes de Componentes

```typescript
import { render, screen } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';

it('deve renderizar e interagir', async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  
  render(<MyComponent onClick={onClick} />);
  
  const button = screen.getByRole('button');
  await user.click(button);
  
  expect(onClick).toHaveBeenCalledTimes(1);
});
```

### Testes de Funções Utilitárias

```typescript
import { myUtilityFunction } from '../utils';

it('deve processar entrada corretamente', () => {
  const result = myUtilityFunction('input');
  expect(result).toBe('expected output');
});
```

## 🎯 Cobertura de Testes

### Componentes UI Testados
- ✅ DataTable - Tabela com ações
- ✅ ErrorMessage - Mensagens de erro
- ✅ LoadingSpinner - Indicador de carregamento
- ✅ PageHeader - Cabeçalho de página
- ✅ StatsCard - Cards de estatísticas

### Regras de Negócio Testadas
- ✅ transacao-validator - Validação de transações
  - Validação de idade para receitas/despesas
  - Compatibilidade de categorias
  - Validação completa de criação

### Utilitários Testados
- ✅ format - Formatação de valores
  - formatCurrency
  - formatNumber

## 🔍 Queries do RTL

### Queries Preferidas (em ordem de prioridade)

1. **getByRole**: Baseado em acessibilidade
   ```typescript
   screen.getByRole('button', { name: /enviar/i })
   ```

2. **getByLabelText**: Para inputs de formulário
   ```typescript
   screen.getByLabelText('Nome')
   ```

3. **getByText**: Para conteúdo de texto
   ```typescript
   screen.getByText('Título da Página')
   ```

4. **getByTestId**: Último recurso
   ```typescript
   screen.getByTestId('custom-element')
   ```

### Variantes de Queries

- `getBy*`: Lança erro se não encontrar
- `queryBy*`: Retorna null se não encontrar
- `findBy*`: Retorna Promise, para elementos assíncronos

## 📊 Boas Práticas

1. **Teste comportamento, não implementação**
   - Teste o que o usuário vê e faz
   - Evite testar detalhes de implementação

2. **Use matchers semânticos**
   ```typescript
   expect(element).toBeInTheDocument();
   expect(button).toBeDisabled();
   expect(input).toHaveValue('texto');
   ```

3. **Simule interações do usuário corretamente**
   ```typescript
   const user = userEvent.setup();
   await user.click(button);
   await user.type(input, 'texto');
   ```

4. **Organize testes com Arrange-Act-Assert**
   ```typescript
   it('deve fazer algo', async () => {
     // Arrange: preparar o estado
     const mockFn = vi.fn();
     render(<Component onAction={mockFn} />);
     
     // Act: executar a ação
     const user = userEvent.setup();
     await user.click(screen.getByRole('button'));
     
     // Assert: verificar o resultado
     expect(mockFn).toHaveBeenCalled();
   });
   ```

5. **Limpe após cada teste**
   - O cleanup é automático (configurado em `setup.ts`)

## 🐛 Debugging

### Ver queries disponíveis
```typescript
const { debug } = render(<Component />);
debug(); // Imprime o HTML no console
```

### Ver queries sugeridas
```typescript
screen.logTestingPlaygroundURL();
```

### Esperar por elementos assíncronos
```typescript
const element = await screen.findByText('Loading complete');
```

## 📚 Recursos

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Library Queries](https://testing-library.com/docs/queries/about)
- [Common Mistakes](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
