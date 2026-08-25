/* ============================================================
   Contracultura Bar — contenido
   Todo lo editable vive acá: menú, agenda, fotos y horarios.
   Los datos de dirección / teléfono / mapa son de ejemplo:
   reemplazalos por los reales antes de publicar.
   ============================================================ */

const MENU = {
  cervezas: {
    titulo: "Cervezas",
    nota: "Canilla rotativa, siempre 5 estilos en línea.",
    items: [
      ["IPA ",      "Lupulada, resinosa, no negocia.",                    6000, "la más pedida"],
      ["Honey",     "Stout tostada, con café de acá adentro.",            6000],
      ["Golden",    "Liviana, pensada para asambleas largas.",            6500],
      ["Irish Red", "Dulzor inicial y un final seco.",                    6500],
      ["Porter",    "Malta torrada y Chocolate, discute con carácter.",   6500, "edición limitada"],
    ],
  },
  tragos: {
    titulo: "Tragos",
    nota: "Tragos clásicos",
    items: [
      ["Molotov de Fernet",         "Fernet, coca cola y mucho hielo.",     10000, "el más pedido"],
      ["Huelga General",            "Gin, tónica, limón o pepino.",         10000],
      ["Gancia de Contrabando",     "Gancia, azúcar, limón y lima-limón.",  10000],
      ["Campari Ni Un Paso Atrás",  "Campari, jugo de naranja.",            10000],
      ["Cynar Autogestivo",         "Cynar y pomelo.",                      10000],
    ],
  },
  picadas: {
    titulo: "Papas & Burgers",
    nota: "Papas de verdad y burgers con carne de verdad",
    items: [
      ["La Beat",     "Burger, cheddar ,panceta.",                        14000],
      ["La Hippie",   "Burger, cheddar, lechuga, tomate.",                14000],
      ["La Punk",     "Burger, cheddar, cebolla car. y huevo",            14000],
      ["Papas Colectivas", "Papas cheddar, panceta y verdeo.",            13500],
      ["Papas Picantes",   "Papas rusticas con salsa picante.",           13500, "vegetariano"],
      ["Papas Rusticas",   "Papas para compartir o no.",                  11500],
    ],
  },
  pizzas: {
    titulo: "Pizzas",
    nota: "Masa madre, 48 horas de fermento.",
    items: [
      ["Muzzarela",         "Muzzarella, salsa, orégano.",          15000, "vegetariano"],
      ["Fugazzeta",         "Muzzarella, cebollas rebeldes.",       15000, "vegetariano"],
      ["Napolitana",        "Muzzarella, tomates y ajo.",           17000, "vegetariano"],
      ["Jamon & Morrones",  "Muzzarella, jamon y morrones asados.", 19000],
      ["Margarita",         "Muzzarella, salsa y albahaca fresca.", 16000, "vegetariano"],
      ["Roquefort",         "Muzzarella, salsa y roquefort.",       20000, "vegetariano"],
    ],
  },
  bebidas: {
    titulo: "Sin alcohol",
    nota: "",
    items: [
      ["Agua del Pueblo",         "Con gas, sin marca.",              2500],
      ["Agua Saborizada",         "Pomelo, Pera, Manzana, Naranja.",  3000],
      ["Gaseosa Autogestionada",  "Coca-cola, seven-up.",             3500],
      ["Café de Ocupa",           "Espresso, tueste propio.",         2500],
    ],
  },
};

const GALERIA = [
  ["assets/galeria/canillas.jpeg", "Barra con canillas de cerveza artesanal"],
  ["assets/galeria/salon.jpg",     "Salón con mesas de madera recuperada"],
  ["assets/galeria/tocando.png",  "Banda tocando en el patio del bar"],
  ["assets/galeria/mural.png",  "Pinta de pared con arte callejero"],
  // ["photo-1533777857889-4be7c70b33f7",  "Detalle de vasos de cerveza en la barra"],
  ["assets/galeria/bar_lleno.png",  "Gente conversando en el bar lleno"],
  // ["photo-1467810563316-b5476525c0f9",  "Fachada del bar de noche, luz cálida"],
  ["assets/galeria/burguer.png",  "Burguer servida sobre la mesa"],
];

// abre: null significa cerrado ese día.
const HORARIOS = [
  ["Lunes",     "13:00", "22:00"],
  ["Martes",    "13:00", "22:00"],
  ["Miércoles", "13:00", "22:00"],
  ["Jueves",    "13:00", "22:00"],
  ["Viernes",   "13:00", "00:00"],
  ["Sábado",    "09:00", "16:00"],
  ["Domingo",   null,   null],
];
