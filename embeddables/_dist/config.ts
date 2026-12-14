import { schema as form_00000000_0000_4000_8000_000000000001 } from './forms/00000000-0000-4000-8000-000000000001/schema.ts';

const config = {
  "projectId": "78bf574f-57a9-4279-be2f-670c45efb42c",
  "forms": {
    "00000000-0000-4000-8000-000000000001": form_00000000_0000_4000_8000_000000000001
  },
  "experiments": [],
  "protocols": [],
  "enabledModules": {
    "analytics": true,
    "experiments": false,
    "forms": true,
    "protocols": false
  },
  "pages": [
    {
      "id": "bienvenida",
      "path": "/",
      "title": "Welcome - DEV-2917 test"
    },
    {
      "id": "energia",
      "path": "/quiz/energia",
      "title": "Energy"
    },
    {
      "id": "descanso-rutina",
      "path": "/quiz/descanso-rutina",
      "title": "Rest - Routine"
    },
    {
      "id": "hogar",
      "path": "/quiz/hogar",
      "title": "Home"
    },
    {
      "id": "compania",
      "path": "/quiz/compania",
      "title": "Company"
    },
    {
      "id": "descanso-casa",
      "path": "/quiz/descanso-casa",
      "title": "Rest - At home"
    },
    {
      "id": "match",
      "path": "/match",
      "title": "Your kitten"
    },
    {
      "id": "reserva",
      "path": "/reserva",
      "title": "Booking"
    },
    {
      "id": "gracias",
      "path": "/gracias",
      "title": "Thank you"
    },
    {
      "id": "no-elegible",
      "path": "/no-elegible",
      "title": "Not eligible"
    },
    {
      "id": "contacto-humano",
      "path": "/contacto",
      "title": "Talk to a person"
    },
    {
      "id": "salida",
      "path": "/salida",
      "title": "Left without booking"
    }
  ]
} as const;

export { config };
export default config;
