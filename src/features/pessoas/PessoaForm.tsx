/**
 * PessoaForm - Formulário de criação/edição de pessoa
 */

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TextField, Stack } from '@mui/material';
import type { Pessoa, PessoaDto } from '@/domain/types';

const pessoaSchema = z.object({
  nome: z.string()
    .min(1, 'Nome é obrigatório')
    .max(100, 'Nome deve ter no máximo 100 caracteres'),
  idade: z.number()
    .int('Idade deve ser um número inteiro')
    .min(1, 'Idade deve ser maior que 0')
    .max(150, 'Idade inválida'),
});

type PessoaFormData = z.infer<typeof pessoaSchema>;

interface PessoaFormProps {
  pessoa?: PessoaDto;
  onSubmit: (data: Pessoa) => void;
}

export default function PessoaForm({ pessoa, onSubmit }: PessoaFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PessoaFormData>({
    resolver: zodResolver(pessoaSchema),
    defaultValues: {
      nome: pessoa?.nome || '',
      idade: pessoa?.idade || 0,
    },
  });

  useEffect(() => {
    if (pessoa) {
      reset({
        nome: pessoa.nome ?? '',
        idade: pessoa.idade ?? 0,
      });
    }
  }, [pessoa, reset]);

  const handleFormSubmit = (data: PessoaFormData) => {
    const pessoaData: Pessoa = {
      id: pessoa?.id,
      nome: data.nome,
      idade: data.idade,
    };
    onSubmit(pessoaData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} id="pessoa-form">
      <Stack spacing={3}>
        <TextField
          label="Nome"
          fullWidth
          {...register('nome')}
          error={!!errors.nome}
          helperText={errors.nome?.message}
          autoFocus
        />

        <TextField
          label="Idade"
          type="number"
          fullWidth
          {...register('idade', { valueAsNumber: true })}
          error={!!errors.idade}
          helperText={errors.idade?.message}
          inputProps={{ min: 1, max: 150 }}
        />
      </Stack>
    </form>
  );
}
