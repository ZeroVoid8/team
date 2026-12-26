type DataErrors = Record<string, Record<string, string>>;

/** Error message for prism exceptions. */
export const exceptionErrorsMessages: DataErrors = {
  ErrorFixed: {
    P1001: "Autenticación en el servidor inválida.",
    P1017: "El servidor ha cerrado la conexión.",
    P2000: "valor proporcionado para la columna es demasiado largo.",
    P2005: "El campo en bd no es válido para el tipo de este campo.",
    P2006: "El valor proporcionado para este campo no es válido.",
    P2002: "Valor registrado previamente.",
    P2003: "Error en clave externa.",
    P2015: "No se encontró un registro relacionado.",
    P2025: "Valor no encontrado o inválido.",
    P2027: "Multiples errores durante la consulta.",
    P2028: "Error en consulta de transacción.",
    P2034:"La transacción falló debido a un conflicto de escritura o un punto muerto. Vuelva a intentar realizar la transacción.",
    P6364: "Usuario no autenticado",
    P6365: "Jugadores en equipo",
    // Custom errors
    P6363: "Excede el máximo de registros permitidos.",
  },
  FieldOrCause: {
    id_signup_player: "Jugador en equipo.",
    name_server: "Jugadores usando este servidor.",
    "Record to update not found.": "No puede actualizar su estado actual.",
  },
};
