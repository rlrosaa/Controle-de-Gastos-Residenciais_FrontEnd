/**
 * TransacaoForm - Formulário de criação/edição de transação com validações de regras de negócio
 */

import { useEffect, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  TextField,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Alert,
} from '@mui/material';
import type { Transacao, TransacaoDto, TipoTransacao } from '@/domain/types';
import { TipoTransacaoEnum } from '@/domain/types';
import { usePessoas } from '@/features/pessoas/hooks';
import { useCategorias } from '@/features/categorias/hooks';
import { validatePessoaIdade, validateCategoriaCompatibility } from '@/domain/rules/transacao-validator';

const transacaoSchema = z.object({
  pessoaId: z.number().int().positive('Selecione uma pessoa'),
  categoriaId: z.number().int().positive('Selecione uma categoria'),
  tipo: z.nativeEnum(TipoTransacaoEnum, {
    message: 'Selecione um tipo válido',
  }),
  valor: z.number()
    .positive('Valor deve ser maior que zero')
    .max(999999999.99, 'Valor muito alto'),
  descricao: z.string()
    .min(1, 'Descrição é obrigatória')
    .max(200, 'Descrição deve ter no máximo 200 caracteres'),
});

type TransacaoFormData = z.infer<typeof transacaoSchema>;

interface TransacaoFormProps {
  transacao?: TransacaoDto;
  onSubmit: (data: Transacao) => void;
}

export default function TransacaoForm({ transacao, onSubmit }: TransacaoFormProps) {
  const { data: pessoasData, loading: loadingPessoas } = usePessoas();
  const { data: categoriasData, loading: loadingCategorias } = useCategorias();

  const pessoas = pessoasData?.pessoas || [];
  const categorias = categoriasData?.categorias || [];

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
    reset,
    setError,
  } = useForm<TransacaoFormData>({
    resolver: zodResolver(transacaoSchema),
    defaultValues: {
      pessoaId: transacao?.pessoaId ?? 0,
      categoriaId: transacao?.categoriaId ?? 0,
      tipo: transacao?.tipo ?? TipoTransacaoEnum.Despesa,
      valor: transacao?.valor ?? 0,
      descricao: transacao?.descricao ?? '',
    },
  });

  const watchedPessoaId = watch('pessoaId');
  const watchedTipo = watch('tipo');

  // Filtra categorias compatíveis com o tipo selecionado
  const categoriasCompativeis = useMemo(() => {
    if (!categorias || watchedTipo === undefined) return [];
    
    return categorias.filter((cat) => {
      const validation = validateCategoriaCompatibility(watchedTipo, cat);
      return validation.isValid;
    });
  }, [categorias, watchedTipo]);

  // Valida regra BR-03: menor de 18 anos só pode criar despesas
  const pessoaValidation = useMemo(() => {
    if (!pessoas || !watchedPessoaId || !watchedTipo) return null;
    
    const pessoa = pessoas.find((p) => p.id === watchedPessoaId);
    if (!pessoa) return null;
    
    const validation = validatePessoaIdade(pessoa, watchedTipo);
    return validation.isValid ? null : validation.message;
  }, [pessoas, watchedPessoaId, watchedTipo]);

  useEffect(() => {
    if (transacao) {
      reset({
        pessoaId: transacao.pessoaId ?? 0,
        categoriaId: transacao.categoriaId ?? 0,
        tipo: transacao.tipo ?? TipoTransacaoEnum.Despesa,
        valor: transacao.valor ?? 0,
        descricao: transacao.descricao ?? '',
      });
    }
  }, [transacao, reset]);

  const handleFormSubmit = (data: TransacaoFormData) => {
    // Validação final das regras de negócio
    if (pessoaValidation) {
      setError('tipo', { message: pessoaValidation });
      return;
    }

    const categoria = categorias?.find((c) => c.id === data.categoriaId);
    if (categoria) {
      const categoriaValidation = validateCategoriaCompatibility(data.tipo, categoria);
      if (!categoriaValidation.isValid) {
        setError('categoriaId', { message: categoriaValidation.message });
        return;
      }
    }

    const transacaoData: Transacao = {
      id: transacao?.id,
      pessoaId: data.pessoaId,
      categoriaId: data.categoriaId,
      tipo: data.tipo as TipoTransacao,
      valor: data.valor,
      descricao: data.descricao,
    };

    onSubmit(transacaoData);
  };

  if (loadingPessoas || loadingCategorias) {
    return <Alert severity="info">Carregando dados...</Alert>;
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} id="transacao-form">
      <Stack spacing={3}>
        {pessoaValidation && (
          <Alert severity="error">{pessoaValidation}</Alert>
        )}

        <FormControl fullWidth error={!!errors.pessoaId}>
          <InputLabel id="pessoa-label">Pessoa</InputLabel>
          <Controller
            name="pessoaId"
            control={control}
            render={({ field }) => (
              <Select
                labelId="pessoa-label"
                label="Pessoa"
                {...field}
              >
                <MenuItem value={0}>Selecione...</MenuItem>
                {pessoas.map((pessoa) => (
                  <MenuItem key={pessoa.id} value={pessoa.id}>
                    {pessoa.nome} ({pessoa.idade} anos)
                  </MenuItem>
                ))}
              </Select>
            )}
          />
          {errors.pessoaId && (
            <FormHelperText>{errors.pessoaId.message}</FormHelperText>
          )}
        </FormControl>

        <FormControl fullWidth error={!!errors.tipo}>
          <InputLabel id="tipo-label">Tipo</InputLabel>
          <Controller
            name="tipo"
            control={control}
            render={({ field }) => (
              <Select
                labelId="tipo-label"
                label="Tipo"
                {...field}
              >
                <MenuItem value={TipoTransacaoEnum.Receita}>Receita</MenuItem>
                <MenuItem value={TipoTransacaoEnum.Despesa}>Despesa</MenuItem>
              </Select>
            )}
          />
          {errors.tipo && (
            <FormHelperText>{errors.tipo.message}</FormHelperText>
          )}
        </FormControl>

        <FormControl fullWidth error={!!errors.categoriaId}>
          <InputLabel id="categoria-label">Categoria</InputLabel>
          <Controller
            name="categoriaId"
            control={control}
            render={({ field }) => (
              <Select
                labelId="categoria-label"
                label="Categoria"
                {...field}
              >
                <MenuItem value={0}>Selecione...</MenuItem>
                {categoriasCompativeis.map((categoria) => (
                  <MenuItem key={categoria.id} value={categoria.id}>
                    {categoria.descricao} ({categoria.finalidade})
                  </MenuItem>
                ))}
              </Select>
            )}
          />
          {errors.categoriaId && (
            <FormHelperText>{errors.categoriaId.message}</FormHelperText>
          )}
        </FormControl>

        <TextField
          label="Descrição"
          fullWidth
          {...register('descricao')}
          error={!!errors.descricao}
          helperText={errors.descricao?.message}
        />

        <TextField
          label="Valor"
          type="number"
          fullWidth
          {...register('valor', { valueAsNumber: true })}
          error={!!errors.valor}
          helperText={errors.valor?.message}
          inputProps={{ min: 0.01, step: 0.01 }}
        />
      </Stack>
    </form>
  );
}
