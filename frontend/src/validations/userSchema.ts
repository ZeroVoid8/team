import { type TSignin } from '@/interfaces/Signin';
import * as yup from 'yup';

export const signinSchema = yup.object<TSignin>({
  email: yup.string().required('Email requerido'),
  password: yup.string().required('Contraseña requerida'),
});
