/**
 * CategoriaForm - Formulário de criação/edição de categoria
 */

import { useEffect } from 'react';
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
} from '@mui/material';
import type { Categoria, CategoriaDto, FinalidadeCategoria } from '@/domain/types';
import { FinalidadeCategoriaEnum } from '@/domain/types';

const categoriaSchema = z.object({
  descricao: z.string()
    .min(1, 'Descrição é obrigatória')
    .max(100, 'Descrição deve ter no máximo 100 caracteres'),
  finalidade: z.nativeEnum(FinalidadeCategoriaEnum, {
    message: 'Selecione uma finalidade válida',
  }),
});

type CategoriaFormData = z.infer<typeof categoriaSchema>;

interface CategoriaFormProps {
  categoria?: CategoriaDto;
  onSubmit: (data: Categoria) => void;
}

export default function CategoriaForm({ categoria, onSubmit }: CategoriaFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<CategoriaFormData>({
    resolver: zodResolver(categoriaSchema),
    defaultValues: {
      descricao: categoria?.descricao ?? '',
      finalidade: categoria?.finalidade ?? FinalidadeCategoriaEnum.Despesa,
    },
  });

  useEffect(() => {
    if (categoria) {
      reset({
        descricao: categoria.descricao ?? '',
        finalidade: categoria.finalidade ?? FinalidadeCategoriaEnum.Despesa,
      });
    }
  }, [categoria, reset]);

  const handleFormSubmit = (data: CategoriaFormData) => {
    const categoriaData: Categoria = {
      id: categoria?.id,
      descricao: data.descricao,
      finalidade: data.finalidade as FinalidadeCategoria,
    };
    onSubmit(categoriaData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} id="categoria-form">
      <Stack spacing={3}>
        <TextField
          label="Descrição"
          fullWidth
          {...register('descricao')}
          error={!!errors.descricao}
          helperText={errors.descricao?.message}
          autoFocus
        />

        <FormControl fullWidth error={!!errors.finalidade}>
          <InputLabel id="finalidade-label">Finalidade</InputLabel>
          <Controller
            name="finalidade"
            control={control}
            render={({ field }) => (
              <Select
                labelId="finalidade-label"
                label="Finalidade"
                {...field}
              >
                <MenuItem value={FinalidadeCategoriaEnum.Receita}>Receita</MenuItem>
                <MenuItem value={FinalidadeCategoriaEnum.Despesa}>Despesa</MenuItem>
                <MenuItem value={FinalidadeCategoriaEnum.Ambas}>Ambas</MenuItem>
              </Select>
            )}
          />
          {errors.finalidade && (
            <FormHelperText>{errors.finalidade.message}</FormHelperText>
          )}
        </FormControl>
      </Stack>
    </form>
  );
}
