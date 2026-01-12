import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod';

const schema = z
  .object({
    username: z.string().min(1, 'Username is required')
  })
  .required();

const useSystemAccessForm = () => {
  return useForm({
    resolver: zodResolver(schema)
  });
};

export default useSystemAccessForm;
