/** Exito de respuestas */
export interface ISucess {
  status: number;
  success: {
    mssg: string;
  };
}
/** Error de respuestas */
export interface IException {
  status: number;
  error: {
    mssg: string;
  };
}

