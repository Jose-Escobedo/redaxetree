// Services offered, rewritten from the previous site's service descriptions.
// Each entry gets its own page at /<slug> and /es/<slug>.
// hero / card = photo ids from photos.json (null = no photo yet: a patterned header and an icon are shown).

export const services = [
  {
    slug: 'tree-removal',
    icon: 'axe',
    hero: 'removal-pine-climber',
    card: 'removal-trunk-sections',
    en: {
      name: 'Tree Removal',
      title: 'Tree Removal in Los Angeles',
      card: 'Safe, controlled removal of dead, dying, hazardous or unwanted trees.',
      intro:
        'Some trees have to come down: they are dead, diseased, leaning toward the house or growing into structures and power lines. We look at each tree first, then take it down in controlled sections with professional equipment, protecting your home and landscaping.',
      points: [
        'Small and large trees',
        'Dead, dying and hazardous trees',
        'Controlled sectional removal near homes and fences',
        'Cleanup and debris removal included',
      ],
      meta: 'Safe tree removal in Los Angeles for dead, hazardous and unwanted trees, small or large. Controlled removal near homes, cleanup included. Free estimates.',
    },
    es: {
      name: 'Remoción de árboles',
      title: 'Remoción de árboles en Los Ángeles',
      card: 'Remoción segura y controlada de árboles secos, enfermos, peligrosos o no deseados.',
      intro:
        'Algunos árboles tienen que quitarse: están secos, enfermos, inclinados hacia la casa o creciendo sobre estructuras y cables eléctricos. Primero revisamos cada árbol y luego lo bajamos por secciones, de forma controlada y con equipo profesional, protegiendo su casa y su jardín.',
      points: [
        'Árboles chicos y grandes',
        'Árboles secos, enfermos y peligrosos',
        'Remoción por secciones cerca de casas y bardas',
        'Limpieza y retiro de escombros incluidos',
      ],
      meta: 'Remoción segura de árboles en Los Ángeles: árboles secos, peligrosos o no deseados, chicos o grandes. Remoción controlada cerca de casas, limpieza incluida. Presupuestos gratis.',
    },
  },
  {
    slug: 'tree-trimming',
    icon: 'scissors',
    hero: 'trim-large-tree-house',
    card: 'trim-large-tree-house',
    en: {
      name: 'Tree Trimming & Pruning',
      title: 'Tree Trimming & Pruning in Los Angeles',
      card: 'Healthier, safer trees: dead branches out, overgrowth cut back.',
      intro:
        'Regular trimming and pruning keeps trees healthy, safe and good-looking. We remove dead and overhanging branches, thin dense crowns and reduce height, which lowers the risk of falling limbs and storm damage.',
      points: [
        'Dead and overhanging branch removal',
        'Crown thinning and height reduction',
        'Clearance from roofs, walls and driveways',
        'Seasonal and routine maintenance',
      ],
      meta: 'Tree trimming and pruning in Los Angeles: dead branch removal, crown thinning, height reduction and routine maintenance. Free estimates.',
    },
    es: {
      name: 'Poda de árboles',
      title: 'Poda de árboles en Los Ángeles',
      card: 'Árboles más sanos y seguros: sin ramas secas ni crecimiento excesivo.',
      intro:
        'La poda regular mantiene los árboles sanos, seguros y bonitos. Quitamos ramas secas y ramas que cuelgan sobre la casa, aclaramos copas densas y reducimos la altura, lo que baja el riesgo de que caigan ramas o de daños por tormentas.',
      points: [
        'Retiro de ramas secas y ramas colgantes',
        'Aclareo de copa y reducción de altura',
        'Despeje de techos, paredes y entradas',
        'Mantenimiento de temporada y de rutina',
      ],
      meta: 'Poda de árboles en Los Ángeles: retiro de ramas secas, aclareo de copa, reducción de altura y mantenimiento de rutina. Presupuestos gratis.',
    },
  },
  {
    slug: 'palm-tree-service',
    icon: 'palm',
    hero: 'palm-before', // the 'after' photo is only 480px wide: too small for a hero
    card: 'palm-after',
    en: {
      name: 'Palm Tree Service',
      title: 'Palm Tree Trimming & Removal in Los Angeles',
      card: 'Palm trimming, skinning and removal, including tall palms.',
      intro:
        'Overgrown palms collect heavy skirts of dead fronds that can fall, hide pests and catch fire. Our climbers trim and skin palms of any height, and remove palms that need to come down.',
      points: ['Palm trimming and dead frond removal', 'Palm skinning', 'Tall palm work by climbers', 'Palm tree removal'],
      meta: 'Palm tree trimming, skinning and removal in Los Angeles, including tall palms. Dead fronds removed and hauled away. Free estimates.',
    },
    es: {
      name: 'Servicio de palmeras',
      title: 'Poda y remoción de palmeras en Los Ángeles',
      card: 'Poda, limpieza de tronco y remoción de palmeras, incluso palmeras altas.',
      intro:
        'Las palmeras descuidadas acumulan una falda pesada de hojas secas que puede caerse, esconder plagas y prenderse. Nuestros escaladores podan y limpian palmeras de cualquier altura, y quitan las que ya tienen que salir.',
      points: ['Poda de palmeras y retiro de hojas secas', 'Limpieza de tronco (skinning)', 'Trabajo en palmeras altas con escaladores', 'Remoción de palmeras'],
      meta: 'Poda, limpieza y remoción de palmeras en Los Ángeles, incluso palmeras altas. Retiramos las hojas secas. Presupuestos gratis.',
    },
  },
  {
    slug: 'stump-grinding',
    icon: 'stump',
    hero: null,
    card: null,
    en: {
      name: 'Stump Grinding',
      title: 'Stump Grinding in Los Angeles',
      card: 'Grind the leftover stump so the area can be used or replanted.',
      intro:
        'A stump left behind after a removal is a tripping hazard, attracts pests and gets in the way. Stump grinding removes the visible part of the stump so you can use the area again or plant something new.',
      points: ['Removes tripping hazards', 'Helps prevent pests', 'Minimal impact on the surrounding yard', 'Fast, efficient service'],
      meta: 'Stump grinding in Los Angeles: remove leftover tree stumps so the area can be used or replanted. Free estimates.',
    },
    es: {
      name: 'Molienda de troncos',
      title: 'Molienda de troncos en Los Ángeles',
      card: 'Molemos el tronco que queda para que pueda usar o replantar el área.',
      intro:
        'El tronco que queda después de quitar un árbol es un peligro para tropezar, atrae plagas y estorba. La molienda quita la parte visible del tronco para que pueda volver a usar el área o plantar algo nuevo.',
      points: ['Elimina el peligro de tropezar', 'Ayuda a evitar plagas', 'Poco impacto en el resto del jardín', 'Servicio rápido y eficiente'],
      meta: 'Molienda de troncos en Los Ángeles: quitamos los troncos que quedan para que pueda usar o replantar el área. Presupuestos gratis.',
    },
  },
  {
    slug: 'emergency-tree-service',
    icon: 'storm',
    hero: null,
    card: null,
    en: {
      name: 'Emergency & Storm Cleanup',
      title: 'Emergency Tree Service & Storm Cleanup in Los Angeles',
      card: 'Fallen or unstable trees and limbs after storms and accidents.',
      intro:
        'Storms and accidents can bring trees down or leave them leaning and unstable. Call us and we will respond promptly to secure your property and remove fallen or dangerous trees and limbs.',
      points: ['Prompt response for urgent situations', 'Fallen and leaning trees', 'Storm damage cleanup', 'Your property’s safety comes first'],
      meta: 'Emergency tree service and storm damage cleanup in Los Angeles: fallen, leaning and unstable trees and limbs removed promptly. Call us for urgent help.',
    },
    es: {
      name: 'Emergencias y tormentas',
      title: 'Servicio de emergencia y limpieza por tormentas en Los Ángeles',
      card: 'Árboles y ramas caídos o inestables después de tormentas y accidentes.',
      intro:
        'Las tormentas y los accidentes pueden tumbar árboles o dejarlos inclinados e inestables. Llámenos y respondemos pronto para asegurar su propiedad y quitar los árboles y ramas caídos o peligrosos.',
      points: ['Respuesta pronta en situaciones urgentes', 'Árboles caídos e inclinados', 'Limpieza de daños por tormenta', 'La seguridad de su propiedad es primero'],
      meta: 'Servicio de árboles de emergencia y limpieza por tormentas en Los Ángeles: quitamos pronto árboles y ramas caídos o inestables. Llámenos si es urgente.',
    },
  },
  {
    slug: 'land-clearing',
    icon: 'field',
    hero: null,
    card: null,
    en: {
      name: 'Lot & Land Clearing',
      title: 'Lot & Land Clearing in Los Angeles',
      card: 'Trees, brush and debris cleared for building, landscaping or cleanup.',
      intro:
        'We clear lots and land for construction, landscaping or a general cleanup, removing trees, brush and debris efficiently while respecting the areas you want to keep.',
      points: ['Residential and commercial lots', 'Brush, small trees and debris', 'Overgrown tree and branch clearing', 'Planned around what stays'],
      meta: 'Lot and land clearing in Los Angeles: trees, brush and debris removed for construction, landscaping or cleanup. Residential and commercial. Free estimates.',
    },
    es: {
      name: 'Limpieza de terrenos',
      title: 'Limpieza de lotes y terrenos en Los Ángeles',
      card: 'Quitamos árboles, maleza y escombros para construir, ajardinar o limpiar.',
      intro:
        'Limpiamos lotes y terrenos para construcción, jardinería o limpieza general: quitamos árboles, maleza y escombros de forma eficiente, respetando las áreas que usted quiere conservar.',
      points: ['Lotes residenciales y comerciales', 'Maleza, árboles chicos y escombros', 'Despeje de árboles y ramas crecidos', 'Planeado alrededor de lo que se queda'],
      meta: 'Limpieza de lotes y terrenos en Los Ángeles: quitamos árboles, maleza y escombros para construir, ajardinar o limpiar. Residencial y comercial. Presupuestos gratis.',
    },
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

// Options for the "service needed" field on the estimate form.
export const projectTypes = [
  ...services.map((s) => ({ value: s.slug, en: s.en.name, es: s.es.name })),
  { value: 'other', en: 'Something else / not sure', es: 'Otro / no estoy seguro' },
];
