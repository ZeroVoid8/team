import { Roles } from "@/interfaces/IAuth";
import { Characters } from "@/interfaces/IPlayers";

export const errorValidation = {
  //Auth
  //user session start
  signIn: {
    email: {
      "string.empty": "email requerido.",
      "string.email": "Email inválido.",
      "any.required": "email requerido.",
    },
    password: {
      "string.empty": "Contraseña requerida.",
      "any.required": "Contraseña requerida.",
      "string.pattern.base":
        "Contraseña de almenos 1 Mayúscula(A-Z), 1 minúscula(a-z), 1 número(0-9), 1 especial( !, @, #, $, %, ^, &, *) y 10 caracteres como máximo.",
    },
  },
  //User registration
  signup: {
    email: {
      "string.empty": "email requerido.",
      "string.email": "Email inválido.",
      "any.required": "email requerido.",
      "string.trim": "Email requiere no estar vacío.",
    },
    password: {
      "string.empty": "Contraseña requerida.",
      "any.required": "Contraseña requerida.",
      "string.pattern.base":
        "Contraseña de almenos 1 Mayúscula(A-Z), 1 minúscula(a-z), 1 número(0-9), 1 especial( !, @, #, $, %, ^, &, *) y 10 caracteres como máximo.",
      "string.trim": "Contraseña requiere no estar vacía.",
    },
    name: {
      "string.empty": "Nombre requerido.",
      "string.min": "Nombre mínimo 10 carácteres.",
      "string.max": "Nombre máximo de 10 carácteres.",
      "string.trim": "Nombre requiere no estar vacío.",
      "any.required": "Nombre es requerido.",
    },
    country: {
      "string.empty": "País requerido.",
      "string.min": "País mínimo 10 carácteres.",
      "string.max": "País máximo de 10 carácteres.",
      "any.required": "País es requerido.",
      "string.trim": "País requiere no estar vacío.",
      "any.only": `País requerido: Continente americano Usa, México, Colombia....`,
    },
    user_role: {
      "string.empty": "Rol es requerido.",
      "any.required": "Rol es requerido.",
      "any.only": `Rol requerido: ${Roles.ADMINISTRADOR} o ${Roles.MODERADOR}.`,
      "string.trim": "Rol requiere no estar vacío.",
    },
    server: {
      "string.empty": "Server es requerido.",
      "any.required": "Server es requerido.",
      "string.min": "Server mínimo 5 carácteres.",
      "string.max": "Server máximo de 10 carácteres.",
      "string.trim": "Server requiere no estar vacío.",
    },
    nick: {
      "string.empty": "Nick es requerido.",
      "string.min": "Nick mínimo 10 carácteres.",
      "string.max": "Nick máximo de 10 carácteres.",
      "string.trim": "Nick requiere no estar vacío.",
      "any.required": "Nick es requerido.",
    },

    ctr: {
      "string.empty": "Clase requerida.",
      "any.only": `Clase requerida: ${Object.values(Characters)}.`,
      "string.min": "Clase mínimo de 2 carácteres.",
      "string.max": "Clase máximo de 4 carácteres.",
      "string.trim": "Clase requiere no estar vacía.",
      "any.required": "Clase es requerida.",
    },
    phone: {
      "string.empty": "Teléfono requerido.",
      "string.trim": "Teléfono requiere no estar vacío.",
      "string.pattern.base":
        "Teléfono no cumple formato (indicativo + número de teléfono válido).",
      "any.required": "Teléfono es requerido.",
    },
  },
  //Players
  players: {
    //Get all players
    allPlayers: {
      server: {
        "string.empty": "Server es requerido.",
        "string.min": "Server mínimo 7 arácteres.",
        "string.max": "Server máximo de 10 carácteres.",
        "string.trim": "Server requiere no estar vacío.",
        "any.required": "server es requerido.",
      },
    },
    create: {
      user_role: {
        "string.empty": "Rol es requerido.",
        "any.required": "Rol es requerido.",
        "any.only": `Rol requerido: ${Roles.USUARIO}.`,
        "string.trim": "Rol requiere no estar vacío.",
      },
    },
    // Remove Player account
    remove: {
      id: {
        "string.empty": "ID es requerido.",
        "any.required": "ID es requerido.",
        "string.trim": "ID requiere no estar vacío.",
      },
    },
    //Create a player character
    createCharacter: {
      id: {
        "string.empty": "ID es requerido.",
        "any.required": "ID es requerido.",
        "string.trim": "ID requiere no estar vacío.",
      },
      nick: {
        "string.empty": "Nick es requerido.",
        "string.min": "Nick mínimo 10 carácteres.",
        "string.max": "Nick máximo de 10 carácteres.",
        "string.trim": "Nick requiere no estar vacío.",
      },
      ctr: {
        "string.empty": "Clase requerida.",
        "any.only": `Clase requerida: ${Object.values(Characters)}.`,
        "string.min": "Clase mínimo de 2 carácteres.",
        "string.max": "Clase máximo de 4 carácteres.",
        "string.trim": "Clase requiere no estar vacía.",
      },
    },
    //Remove a player character
    removeCharacter: {
      id: {
        "string.empty": "ID es requerido.",
        "any.required": "ID es requerido.",
        "string.trim": "ID requiere no estar vacío.",
      },
    },
    //Confirm player assistance
    createAttendance: {
      id: {
        "string.empty": "ID es requerido.",
        "any.required": "ID es requerido.",
        "string.trim": "ID requiere no estar vacío.",
      },
    },
    //Cancel player assistance
    cancelAttendance: {
      id: {
        "string.empty": "ID es requerido.",
        "any.required": "ID es requerido.",
        "string.trim": "ID requiere no estar vacío.",
      },
    },
  },
  //Teams
  teams: {
    //All teams
    allTeams: {
      server: {
        "string.empty": "Server es requerido.",
        "string.min": "Server mínimo 7 arácteres.",
        "string.max": "Server máximo de 10 carácteres.",
        "string.trim": "Server requiere no estar vacío.",
        "any.required": "server es requerido.",
      },
    },
    create: {
      server: {
        "string.empty": "Server es requerido.",
        "string.min": "Server mínimo 7 arácteres.",
        "string.max": "Server máximo de 10 carácteres.",
        "string.trim": "Server requiere no estar vacío.",
        "any.required": "server es requerido.",
      },
      tactic: {
        "string.empty": "Táctica es requerida.",
        "string.min": "Táctica mínimo 8 arácteres.",
        "string.max": "Táctica máximo de 10 carácteres.",
        "string.trim": "Táctica requiere no estar vacía.",
        "any.required": "Táctica es requerida.",
      },
      players: {
        players_base: {
          "array.length": "Jugadores máximo de 5.",
          "array.includesRequiredUnknowns": "Jugadores requeridos.",
          "array.base": "Tipo para jugadores  incompatible."
        },
        id_player: {
          "string.empty": "Jugador es requerido",
          "string.max": "Jugador máximo de 40 carácteres",
          "any.required": "Jugador es requerido.",
        },
        leader: {
          "string.empty": "Jugador líder es requerido.",
          "any.required": "Jugador líder es requerida.",
          "any.only": "Jugador líder debe ser true o false.",
        },
      },
      players_id: {
        "array.includesRequiredUnknowns": "Jugadores requeridos.",
        "array.base": "Tipo para jugadores  incompatible.",
        "array.unique": "Jugadores deben ser unicos.",
        "string.base": "Jugadores requiere ser una cadena de texto.",
        "array.length": "Jugadores máximo de 5.",
        "string.empty": "Jugador es requerido",
        "any.required": "Jugador es requerido.",
      },
    },
    disband: {
      server: {
        "string.empty": "Server es requerido.",
        "string.min": "Server mínimo 7 arácteres.",
        "string.max": "Server máximo de 10 carácteres.",
        "string.trim": "Server requiere no estar vacío.",
        "any.required": "server es requerido.",
      },
      players: {
        "array.unique": "Jugadores de jugadores deben ser unicos.",
        "array.length": "Jugadores máximo de 5.",
        "string.base": "Jugadores requiere ser una cadena de texto.",
        "string.empty": "Jugador es requerido",
        "any.required": "Jugador es requerido.",
      },
      team: {
        "string.empty": "Equipo es requerido",
        "string.max": "Equipo máximo de 40 carácteres",
        "any.required": "Equipo es requerido.",
      },
    },
    exchange: {
      player: {
        "string.empty": "Jugador es requerido.",
        "string.min": "Jugador mínimo 7 arácteres.",
        "string.max": "Jugador máximo de 10 carácteres.",
        "any.required": "Jugador es requerido.",
      },
      playerTo_exchange: {
        "string.empty": "Jugador a intercambiar requerido.",
        "string.min": "Jugador a intercambiar mínimo 7 carácteres.",
        "string.max": "Jugador a intercambiar máximo de 40 carácteres.",
        "any.required": "Jugador a intercambiar es requerido.",
      },
      players: {
        "array.unique": "Jugadores deben ser unicos.",
        "string.base": "Jugadores requiere ser una cadena de texto.",
        "array.length": "Jugadores máximo de 5.",
        "string.empty": "Jugadores es requeridos",
        "any.required": "Jugadores es requeridos.",
      },
    },
  },
};
