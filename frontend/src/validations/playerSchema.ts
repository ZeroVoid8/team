import type {
  ICreatePlayerUserAccount,
  ICreatePlayerAccount,
} from '@/interfaces/Players';
import * as yup from 'yup';

export const createPlayerUserSchema = yup.object<ICreatePlayerUserAccount>({
  email: yup.string().email().trim().required(),
  password: yup
    .string()
    .trim()
    .min(12)
    .max(20)
    .matches(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])(?=.*[0-9])(?=.*[a-z])(?=.{9,})/,
      'Increase security Required'
    )
    .required(),
  name: yup.string().trim().max(10).required(),
  phone: yup.string().trim().required(),
  country: yup.string().trim().required(),
  server: yup.string().trim().max(10).min(5).required(),
});

export const createPlayerSchema = yup.object<ICreatePlayerAccount>({
  nick: yup.string().trim().max(10).min(5).required(),
  ctr: yup.string().trim().required(),
});
