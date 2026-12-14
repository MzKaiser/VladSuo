window.VLADSUO_MATCHUPS = window.VLADSUO_MATCHUPS || {};
window.VLADSUO_MATCHUPS.yasuo = [
  {
    enemyId: 'Ahri',
    enemyName: 'Ahri',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Presiona la oleada desde nivel 1, usa tu E entre súbditos para esquivar su Q y guarda el Muro de Viento (W) exclusivamente para su Encanto (E).',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 6333, 3026]
    },
    explanation: {
      laning: 'Yasuo domina este enfrentamiento si gestionas bien el espacio de la oleada y no regalas tu escudo pasivo con ataques básicos gratuitos. En niveles 1 y 2 puedes empujar con Q y buscar intercambios cortos usando E sobre los súbditos magos para forzar su E (Encanto). Si bloqueas su E con tu Muro de Viento (W) o la esquivas lateralmente con un dash, Ahri pierde todo su potencial de desconexión y puedes extender el trade hasta quemarle el Destello o matarla antes de nivel 6. Cuando obtenga su R, no gastes tu Q3 de forma predecible; acércate con E-Q y guarda el tornado a quemarropa para obligarla a usar cargas de Impulso Espiritual defensivamente.',
      midLate: 'En el juego medio, Ahri intentará limpiar rápido con Q y rotar por el río junto a su jungla. Empuja las calles laterales aprovechando tu superioridad en duelo 1v1 si no tiene ventaja masiva, o únete a escaramuzas donde tu W corte sus ángulos de pick con Encanto sobre tus carries. En peleas de equipo, busca entrar tras un levantamiento aliado o conecta un Airblade sobre su frontlane para llegar hasta ella una vez gaste sus dashes.',
      tips: [
        'Tira tu Muro de Viento (W) justo cuando Ahri inicie la animación de Encanto (E); bloquearás también el retorno de su Q si lo posicionas en ángulo.',
        'Usa los súbditos enemigos como rieles para entrar y salir con E, evitando quedar en línea recta donde su Q impacte ida y vuelta con daño verdadero.',
        'A nivel 6, guarda tu E sobre Ahri hasta después de su primer dash de R para seguirla de inmediato y asegurar la R con un tornado cercano (EQ3).'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Orbe del Engaño', cd: '7s', note: 'Su herramienta de limpieza y poke; aprovecha los 7s para entrar entre súbditos.' },
      { key: 'W', name: 'Fuego Zorruno', cd: '9s - 5s', note: 'Velocidad de movimiento para kitear; no extiendas chases sin súbditos cerca.' },
      { key: 'E', name: 'Encanto', cd: '12s', note: 'Objetivo prioritario de tu W; sin E queda completamente vulnerable al all-in.' },
      { key: 'R', name: 'Impulso Espiritual', cd: '130s - 80s', note: 'Tiene 3 cargas de movilidad; fuerza su uso antes de comprometer Destello + R.' }
    ]
  },
  {
    enemyId: 'Akali',
    enemyName: 'Akali',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'Castiga su energía en niveles 1-2 antes del Velo del Crepúsculo, congela cerca de tu torre y respeta su pico de nivel 6 con R1-E.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8010,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'A nivel 1, Akali es muy frágil y su Q consume casi toda su energía, dándote la ventaja para tomar control de la oleada y desgastarla con Q a máximo rango. Una vez que sube a nivel 2 y desbloquea su W (Velo del Crepúsculo), nunca pelees dentro del humo: retrocede hacia tus súbditos y espera que expire sus 5-7 segundos antes de volver a tradear. El proyectil más importante a bloquear con tu Muro de Viento (W) es su E1 (Maniobra Shuriken), ya que corta su combo de ejecución y su movilidad principal. Al llegar al nivel 6, si te quedas al 60% de vida lejos de tu torre, su combo R1-E1 garantizado te matará sin que puedas responder.',
      midLate: 'En sidelane, Akali tiene ventaja de 1v1 si logra esquivar tu Q3 con su E o R, por lo que no debes forzar duelos en zonas abiertas sin oleada que te dé movilidad. Juega en torno a objetivos neutrales donde el daño sostenido de tu Q y tu W ayuden a cortar el ángulo de su shuriken hacia tus tiradores. Tus tornados en área dentro de su humo pueden revelar su silueta brevemente y permitirte ultear si logras predecir su desplazamiento.',
      tips: [
        'Lanza tu Q de acero en la dirección hacia donde Akali se mueve dentro del Velo (W) para detectar la silueta roja y mantener stacks de Q.',
        'Bloquea su E1 con Muro de Viento (W) cuando intente el combo R1 -> E1 inmediato; si fallas el timing, al menos dashes hacia un súbdito para evitar la marca.',
        'Mantén la oleada congelada cerca de tu torre entre niveles 4 y 7 para negarle el espacio largo donde Akali abusa de la velocidad de su pasiva.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Pleno de Cinco Puntas', cd: '1.5s (Energía)', note: 'Consume mucha energía en rangos bajos; castígala tras lanzar dos Q seguidas.' },
      { key: 'W', name: 'Velo del Crepúsculo', cd: '20s', note: 'Su mayor herramienta defensiva; tienes 20 segundos reales de ventaja tras que desaparezca.' },
      { key: 'E', name: 'Maniobra Shuriken', cd: '16s - 10s', note: 'Proyectil bloqueable por tu W; si lo falla pierde la mitad de su daño.' },
      { key: 'R', name: 'Ejecución Perfecta', cd: '120s - 60s', note: 'El segundo dash (R2) ejecuta por vida faltante; guarda escudo pasivo o Destello.' }
    ]
  },
  {
    enemyId: 'Annie',
    enemyName: 'Annie',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Respeta su barra de 4 cargas de Piromanía, mitiga su poke con Segundo Aire y corta su R-W de burst entrando cuando gaste el stun en súbditos.',
    spells: ['SummonerFlash', 'SummonerBoost'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8242],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3111,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3139]
    },
    explanation: {
      laning: 'Annie castiga cualquier dash descuidado porque su W y su R (Tibbers) atraviesan por completo tu Muro de Viento (W). En niveles 1-3, juega alrededor de su medidor de pasiva: cuando tiene 3 cargas puede activar E y luego lanzarte un stun instantáneo. Tu ventana de oro aparece en cuanto gasta la Q para asegurar un cañón con 4 cargas o cuando tiene 0-1 cargas; ahí puedes usar E sobre los súbditos frontales, forzar un trade largo con Compás Letal y retroceder con la oleada trasera. Purificar (Cleanse) y Botas de Mercurio reducen drásticamente su amenaza de combo 100-0 en nivel 6.',
      midLate: 'En mid y late game, Annie buscará Destello + Tibbers en flancos o arbustos sin visión para borrar a los carries. Nunca camines por zonas oscuras del mapa ni uses E hacia adelante sin saber dónde está ella ni si tiene el stun cargado. En teamfights, si logras bloquear su Q con Muro de Viento cuando intenta stunearte de lejos, o purificas instantáneamente su R para ultear sobre el backline enemigo, cambias el resultado de la pelea.',
      tips: [
        'Nunca bloquees pensando que tu W detiene su W o R: tu Muro de Viento solo bloquea la Q de Annie, así que resérvalo para cuando la veas con 4 cargas intentando stunearte con Q.',
        'Lleva Purificar si el jungla enemigo tiene CC adicional; limpiar el stun de Tibbers te permite usar E sobre Tibbers como puente para escapar o reposicionarte.',
        'Usa Segundo Aire + Escudo de Doran para absorber su rango de autoataque (625) en niveles tempranos sin perder demasiado HP antes de tu primer back.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Desintegración', cd: '4s', note: 'Bloqueable con W; si la gasta con stun cargado sobre un súbdito, entra de inmediato.' },
      { key: 'W', name: 'Incineración', cd: '8s', note: 'Atraviesa tu Muro de Viento; ten cuidado de no dashear directo hacia su cono.' },
      { key: 'E', name: 'Escudo Fundido', cd: '12s - 10s', note: 'Le da velocidad de movimiento y carga su pasiva; cuidado si está en 3 stacks.' },
      { key: 'R', name: 'Invocar: Tibbers', cd: '130s - 100s', note: 'Burst instantáneo en área que ignora W; puedes usar E sobre Tibbers para desplazarte.' }
    ]
  },
  {
    enemyId: 'Azir',
    enemyName: 'Azir',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Usa el Muro de Viento (W) para cancelar la R de Azir si intenta hacer Shurima Shuffle y fuerza trades largos antes de que escale con Nashor.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3026, 6333]
    },
    explanation: {
      laning: 'Azir intentará hostigarte constantemente con Q + ataques de soldados cada vez que intentes farmear un súbdito. Deja que la oleada empuje ligeramente hacia ti en niveles 1-2 para no exponerte a ganks y evita pararte en medio de tus propios súbditos para que no empuje y te pokee al mismo tiempo. En cuanto gaste su Q (Conquistador de las Arenas) para reposicionar soldados, tienes una ventana clara de 10+ segundos en early para usar E hacia él, activar Compás Letal y forzar un intercambio prolongado. Tu Muro de Viento (W) no detiene los ataques básicos de los soldados, pero SÍ detiene el muro de su definitiva (R) mientras se desplaza.',
      midLate: 'En mid-late game, Azir supera a Yasuo en daño sostenido de teamfight si logra posicionarse detrás de su frontlane. Tu trabajo es empujar la línea lateral y forzarlo a responder en 1v1 donde Yasuo tiene ventaja si esquiva el combo E-Q de escape o lo corta con su Q3. En escaramuzas, coloca el Muro de Viento frente a su posible ángulo de Shurima Shuffle para proteger a tu equipo y negar su iniciación.',
      tips: [
        'Tu Muro de Viento (W) destruye/bloquea por completo la falange de soldados de la R de Azir mientras avanza; úsalo de reacción cuando haga E-Q hacia ti.',
        'Cuenta los soldados activos: si Azir tiene 2 soldados fuera y ya usó su Q hacia atrás o un lado, usa E sobre los súbditos contrarios para flanquearlo.',
        'Al ultear con Yasuo, posicionate detrás de él (la R de Yasuo te coloca al borde del alcance de la torre si es necesario) para evitar que te empuje bajo su propia torre con R.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Conquistador de las Arenas', cd: '14s - 6s', note: 'Sin Q no puede mover soldados ni escapar lejos; ventana principal para tradear.' },
      { key: 'W', name: '¡Levántense!', cd: '10s - 6s (recarga)', note: 'Los ataques de soldados atraviesan tu Muro de Viento (W).' },
      { key: 'E', name: 'Arenas Movedizas', cd: '22s - 16s', note: 'Enfriamiento altísimo; si lo usa para escudo o huir, tienes dominio total por 20s.' },
      { key: 'R', name: 'División Imperial', cd: '120s - 90s', note: 'Bloqueable con tu W antes de que termine su recorrido.' }
    ]
  },
  {
    enemyId: 'Cassiopeia',
    enemyName: 'Cassiopeia',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'El Muro de Viento (W) bloquea su E y ancla el trade; nunca entres en su Miasma (W) porque bloquea tu E y tu R.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3111,
      core: [3153, 6673, 3031],
      situational: [3091, 3033, 3156]
    },
    explanation: {
      laning: 'Cassiopeia es un duelista brutal si logra conectarte su Q (Explosión Nociva) y encadenar E sin descanso, además de que su W (Miasma) aplica Anclado, impidiendo por completo que uses tu E, tu R o Destello. En niveles 1-2 juega con cautela usando E entre súbditos para esquivar su Q; si falla su Q, pierde casi todo su daño sostenido. Cuando decidas buscar un all-in, coloca tu Muro de Viento (W) entre ella y tú para bloquear sus proyectiles de E (Colmillos Gemelos) y gira el personaje justo antes de su animación de R para recibir solo ralentización en lugar de aturdimiento.',
      midLate: 'En sidelane, el enfrentamiento depende totalmente de quién controle la distancia y del timing de Miasma. Si Cassiopeia tiene Serafín y Rylai, te kiteará fácilmente en campo abierto sin súbditos; busca peleas con oleada presente y fuerza su R mirando en dirección contraria mientras cargas Q3. En teamfights, tu W corta su DPS hacia tus tanques y carries por 4 segundos completos.',
      tips: [
        'Tu Muro de Viento (W) bloquea los Colmillos Gemelos (E) de Cassiopeia y también el proyectil de Miasma (W) antes de que toque el suelo.',
        'Si pisas su Miasma (W), no puedes lanzar R ni aunque tengas al enemigo levantado con Q3; sal del charco caminando primero antes de apretar R.',
        'Practica el giro de espalda con un clic opuesto justo al hacer EQ3 para evitar quedar aturdido por su R (Mirada Petrificante) a quemarropa.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Explosión Nociva', cd: '3.5s', note: 'Si la esquivas con un dash de E, su E pierde el daño extra y no tendrá velocidad.' },
      { key: 'W', name: 'Miasma', cd: '24s - 18s', note: 'Anula tu E y tu R; su enfriamiento es largo, castígala cuando lo gaste.' },
      { key: 'E', name: 'Colmillos Gemelos', cd: '0.75s', note: 'Proyectil bloqueable por tu W; juega pegado a tu muro durante el duelo.' },
      { key: 'R', name: 'Mirada Petrificante', cd: '120s - 80s', note: 'Date la vuelta en la animación de casteo para evitar el stun de 2 segundos.' }
    ]
  },
  {
    enemyId: 'Diana',
    enemyName: 'Diana',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Bloquea su Q curva con Muro de Viento (W) para evitar el reset de su E y castiga su falta de escape una vez se compromete.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'Diana tiene un burst engañoso en niveles 3-6 si consigue marcarte con su Q (Impacto Creciente) y resetear su E. A nivel 1-2 puedes superarla en daño sostenido con Compás Letal si rompes su escudo de W con tu Q y sigues pegando. La clave absoluta es usar tu Muro de Viento (W) en diagonal hacia la derecha de Diana (desde donde nace el arco de su Q) o usar E hacia su lado izquierdo para esquivarlo: sin marca de Luz Lunar, si Diana entra con E queda sin reset ni vía de escape. A nivel 6, guarda un dash de E sobre un súbdito o sobre ella misma para salir del radio de caída de su R antes de que explote.',
      midLate: 'En sidelane, Yasuo con Rey Arruinado + Arcoescudo supera cómodamente el daño sostenido de Diana si no te alcanza su R completa. En teamfights, Diana buscará un Destello + E + R múltiple sobre tu equipo; si tienes visión de ella flanqueando, prepárale un tornado para interrumpir su E en pleno vuelo o úsalo en su caída para aislarla antes de que active Zhonya.',
      tips: [
        'La Q de Diana siempre describe un arco desde su mano derecha; camina o usa E hacia tu derecha (su izquierda) para esquivarla de forma natural.',
        'Puedes usar E sobre un súbdito justo cuando Diana lance su R para salir del centro antes de que caiga la explosión lunar.',
        'Tu Muro de Viento (W) bloquea tanto su Q como las esferas giratorias de su W (Cascada Pálida) si la posicionas encima de ellas.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Impacto Creciente', cd: '8s - 6s', note: 'Si la bloqueas con W o la esquivas, Diana no puede resetear su E.' },
      { key: 'W', name: 'Cascada Pálida', cd: '15s - 11s', note: 'Escudo y daño cuerpo a cuerpo; espera a que expiren los orbes para all-in si puedes.' },
      { key: 'E', name: 'Torrente Lunar', cd: '22s - 14s', note: 'Sin marca de Q tiene 22s de enfriamiento; castígala si entra sin reset.' },
      { key: 'R', name: 'Atracción Lunar', cd: '100s - 80s', note: 'Retrasa tu E o Destello para salir del radio de impacto antes del daño.' }
    ]
  },
  {
    enemyId: 'Ekko',
    enemyName: 'Ekko',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Gana los trades largos con Compás Letal, bloquea el regreso de su Q con W y vigila su sombra para no ultear encima de su Cronorruptura.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3026, 6333]
    },
    explanation: {
      laning: 'Yasuo tiene la ventaja natural en fase de líneas contra Ekko porque su daño sostenido supera ampliamente el patrón de entrada y salida de Ekko (E-Q-pasiva). En niveles 1-2, presiona la oleada y usa E sobre Ekko en cuanto lance su Q sobre los súbditos; al bloquear o esquivar la vuelta de su Q, no podrá activar las 3 cargas de Resonancia Z-Drive. Presta atención si Ekko desaparece hacia niebla de guerra: suele tirar su W (Convergencia Paralela) desde fuera de visión para atraparte en el centro de la línea. A nivel 6, mantén la presión sin sobreextenderte sobre su holograma de R.',
      midLate: 'En mid-late game, Ekko empujará sidelanes muy rápido con su Q y buscará flancos. En el 1v1 lateral puedes vencerlo siempre que evites recibir el stun de su W y no te comas el daño masivo de su R; usa tus stacks de Q para seguir presionándolo y fuérzalo a gastar Cronorruptura defensiva. En peleas grupales, un Airblade rápido con Q3 antes de que reaccione con su R suele bastar para borrarlo si ya recibió algo de CC.',
      tips: [
        'Coloca tu Muro de Viento (W) detrás o frente a Ekko para eliminar la Q en su viaje de ida o de vuelta, negándole las 3 marcas de su pasiva.',
        'Si ves la animación de Ekko lanzando su W (un fantasma bateando), sal inmediatamente de la línea de súbditos por los laterales con E.',
        'Cuando Ekko tenga R, evita ultearlo justo encima de su sombra brillante; espera a que se aleje de la sombra o fuerza su R primero con un EQ normal.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Rebobinador de Tiempo', cd: '9s - 7s', note: 'Bloqueable con W en cualquier dirección; si la gasta en oleada, tradea libremente.' },
      { key: 'W', name: 'Convergencia Paralela', cd: '22s - 14s', note: 'Tarda 3 segundos en activarse; si la gasta sin acertar, tienes 20s de control.' },
      { key: 'E', name: 'Salto de Fase', cd: '9s - 7s', note: 'Su único dash en early; úsalo como referencia para no tirar Q3 predecible.' },
      { key: 'R', name: 'Cronorruptura', cd: '110s - 50s', note: 'Cuidado con el daño explosivo si su sombra alcanza a superponerse contigo.' }
    ]
  },
  {
    enemyId: 'Fizz',
    enemyName: 'Fizz',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Abusa de niveles 1-2 con Compás Letal, esquiva su E con un dash sobre súbditos y detén su tiburón (R) con el Muro de Viento (W).',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3156, 3091, 3026]
    },
    explanation: {
      laning: 'A nivel 1 y 2 tienes el control absoluto de la línea: Fizz es cuerpo a cuerpo y no puede tocar los súbditos sin comerse tus Q y autoataques. Mete presión de rebote (crash de 3ra oleada) y mantén Coraza Ósea intacta para su combo de nivel 3 (Q-AA-W-E). El punto clave del matchup es tu reacción con Muro de Viento (W): puedes bloquear su definitiva (Carnaza para Tiburones) y evitar que se adhiera, dejando el tiburón caído lejos de ti. Además, no lances tu Q3 si Fizz aún tiene disponible su E (Juguetón / Gamberro), o lo esquivará fácilmente y te caerá encima.',
      midLate: 'En mid game, Fizz buscará rotaciones por bot o emboscadas desde niebla con su tiburón a máximo rango. En sidelane, Yasuo con Arcoescudo Inmortal y ventaja de nivel gana el duelo directo si no pisas el área de su R y si usas un súbdito para esquivar la caída de su E. En peleas de equipo, protege la retaguardia interceptando su R con Muro de Viento antes de lanzarte.',
      tips: [
        'Tu Muro de Viento (W) frena el pez de la R de Fizz en el aire; aunque quede en el suelo, usa E sobre un súbdito para salir del círculo de mordida.',
        'Cuando Fizz salte en su tridente (E), espera hacia dónde apunta y usa tu E sobre un súbdito cercano en dirección opuesta para que falle todo su daño.',
        'Nunca tires un tornado al azar mientras Fizz tenga su E disponible; acércate con EQ normal para forzar su salto primero y luego conecta el Q3.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Golpe de Erizo de Mar', cd: '8s - 6s', note: 'Dash lineal predecible; si te atraviesa, golpéalo de inmediato con AA-Q.' },
      { key: 'W', name: 'Tridente Piedramar', cd: '7s - 5s', note: 'Su reset de autoataque; activa su burst junto con Electrocutar.' },
      { key: 'E', name: 'Juguetón / Gamberro', cd: '16s - 10s', note: 'Sin E, Fizz no tiene invulnerabilidad ni escape; all-in inmediato.' },
      { key: 'R', name: 'Carnaza para Tiburones', cd: '100s - 70s', note: 'Proyectil bloqueable con tu W; mantenla lista desde nivel 6.' }
    ]
  },
  {
    enemyId: 'Galio',
    enemyName: 'Galio',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Bloquea su Q para evitar poke, fuerza trades largos con Rey Arruinado y evita pelear sin visión cuando tenga su R lista para rotar.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8010,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3033, 6333]
    },
    explanation: {
      laning: 'Galio es difícil de matar en un solo combo por su escudo mágico pasivo, su W reductora de daño y la amenaza constante de gank con E + W. En niveles 1-3, evita que limpie y te golpee a la vez colocándote fuera de la línea de súbditos; puedes bloquear los tornados de su Q con tu Muro de Viento (W) antes de que converjan. Si Galio falla su E (Puño de Justicia) al intentar iniciarte o se queda sin su W, extiéndele el trade con Conquistador porque tu daño físico sostenido destruye sus resistencias bajas en early. A nivel 6, mantén la oleada bajo presión para castigar con placas si abandona la línea con su R.',
      midLate: 'En mid-late game, Galio aporta mucho más CC en equipo que tú en una pelea frontal desordenada, así que genera presión constante en sidelane con Rey Arruinado + Filo Infinito. Puedes cortar su E o cancelar su canalización de R a distancia si tienes un tornado cargado a mano. En teamfights, entra después de que Galio haya gastado su taunt (W) para evitar quedar inmovilizado frente al equipo rival.',
      tips: [
        'Tu Q3 (tornado) interrumpe tanto el canal de su W (Escudo de Durand) si lo levantas antes de soltarlo como la canalización de su definitiva (R).',
        'El Muro de Viento (W) destruye ambos proyectiles laterales de la Q de Galio, evitando que cree el torbellino de daño porcentual en el suelo.',
        'Compra Espada del Rey Arruinado como primer ítem para derretir su acumulación de vida base y armadura temprana en duelos largos.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Vientos de Guerra', cd: '11s - 7s', note: 'Proyectil bloqueable con W; si la gasta en farmear, gana el espacio de la línea.' },
      { key: 'W', name: 'Escudo de Durand', cd: '18s - 14s', note: 'Reduce el daño recibido; no gastes tu burst ni tu R mientras mantenga el escudo activo.' },
      { key: 'E', name: 'Puño de Justicia', cd: '11s - 7s', note: 'Hace un pequeño paso atrás antes de cargar; usa E lateral sobre un súbdito para esquivarlo.' },
      { key: 'R', name: 'Entrada Heroica', cd: '180s - 140s', note: 'Interrumpible con tu Q3; empuja fuerte y tira torre si rota hacia otra línea.' }
    ]
  },
  {
    enemyId: 'Hwei',
    enemyName: 'Hwei',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Usa el Muro de Viento (W) para bloquear su EQ (miedo) y su R, y entra agresivamente con E en cuanto gaste su libro de control (E).',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'Hwei tiene mucho rango y herramientas de control de oleadas, pero sufre enormemente contra la movilidad continua de Yasuo cuando la línea está llena de súbditos. En niveles 1-2 evita su QE (lava en línea) saliéndote hacia los costados y no permitas que marque su pasiva gratis. La interacción clave está en su libro E: su EQ (miedo en línea recta) y su EE (fauces que atraen) son su única defensa si entras encima de él. Si bloqueas su EQ o su R con tu Muro de Viento (W), o esquivas su EE con un dash hacia atrás o diagonal, Hwei no tiene ninguna forma de despegarte y muere en un solo all-in.',
      midLate: 'En mid y late game, Hwei querrá asediar torres y zonas de dragón con QW y QE desde atrás. No dejes que te desgaste antes de la pelea; busca flancos con visión o usa los súbditos de la línea para llegar rápidamente a él. En teamfights, un buen Muro de Viento bloquea tanto su QQ como su EQ y su R (Espiral de Desesperación), anulando por completo su combo de impacto.',
      tips: [
        'Tu Muro de Viento (W) bloquea los proyectiles clave de Hwei: QQ, EQ (el miedo lineal) y su definitiva R (Espiral de Desesperación).',
        'Su EE (las mandíbulas en el suelo) NO es bloqueable con Muro de Viento, así que resérvate un dash de E sobre un súbdito cercano para salir de su área.',
        'En cuanto veas a Hwei usar QE para limpiar los súbditos magos, salta sobre la primera línea con E y fuérzalo a gastar su libro E a quemarropa.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sujeto: Desastre (QQ/QW/QE)', cd: '10s - 6s', note: 'Comparte enfriamiento entre las tres variantes; si usa QE en la oleada, entra.' },
      { key: 'W', name: 'Sujeto: Serenidad (WQ/WW/WE)', cd: '18s - 14s', note: 'WW le da un escudo leve y WE recarga maná/daño; no frena tu all-in.' },
      { key: 'E', name: 'Sujeto: Tormento (EQ/EW/EE)', cd: '13s - 11s', note: 'Su única defensa real; si falla EQ o EE, tienes 12 segundos para matarlo.' },
      { key: 'R', name: 'Espiral de Desesperación', cd: '140s - 80s', note: 'Proyectil de velocidad media totalmente bloqueable con tu W.' }
    ]
  },
  {
    enemyId: 'Irelia',
    enemyName: 'Irelia',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'Respeta su pasiva a 4 cargas, bloquea su E2 con Muro de Viento (W) o esquívala con dash, y nunca pelees en oleada baja de vida.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3047,
      core: [3153, 6673, 3031],
      situational: [3033, 6333, 3026]
    },
    explanation: {
      laning: 'Es uno de los duelos mecánicos más exigentes y volátiles para Yasuo. A nivel 1, si Irelia empieza con Q y carga las 4 marcas de Fervor Jonio sobre los primeros 3 súbditos melee, te ganará el intercambio por puro daño de ataque y velocidad; tu objetivo a nivel 1 es castigarla antes de que cargue pasiva o dejar que pushee hacia ti. A partir de nivel 3, jamás luches cuando tenga 4 stacks y los súbditos aliados estén con poca vida para curarse y bailar con Q. Puedes bloquear tanto la segunda cuchilla de su E (Dúo Impecable) como su definitiva (Filo de la Vanguardia) con tu Muro de Viento (W), lo que da la vuelta por completo al 1v1.',
      midLate: 'En sidelane con Rey Arruinado + Punteras de Acero Revestidas + Recordatorio Letal, el duelo se vuelve un puro choque de habilidades. Si consigues bloquear su E o su R con tu W y conectas un Keyblade/Airblade rápido mientras reduces su curación, ganarás el 1v1; si te acierta el stun y la R con oleada alrededor, te derretirá. En teamfights, intenta cortar su R con Muro de Viento antes de que marque a tus carries.',
      tips: [
        'Tu Muro de Viento (W) bloquea el segundo proyectil de la E de Irelia (desaparece el stun antes de conectar) y también destruye las cuchillas de su R si interceptas el proyectil principal.',
        'Predice la Q de Irelia sobre un súbdito con poca vida colocando tu Q o Q3 justo en ese súbdito para castigarla apenas aterrice.',
        'Compra Punteras de Acero Revestidas y Llamado del Verdugo temprano si la línea está pareja; frenar su curación de Q + Rey Arruinado es decisivo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Embate de Cuchillas', cd: '11s - 7s (0s con reset)', note: 'Si falla un reset sobre un súbdito o campeón, queda inmóvil y vulnerable por completo.' },
      { key: 'W', name: 'Danza Desafiante', cd: '20s - 12s', note: 'Reduce mucho daño físico; aguanta tu Q3 o tu R hasta que termine de canalizar.' },
      { key: 'E', name: 'Dúo Impecable', cd: '16s - 12s', note: 'Bloqueable con W o esquivable con tu E; sin marca no obtiene reset gratis.' },
      { key: 'R', name: 'Filo de la Vanguardia', cd: '140s - 100s', note: 'Proyectil interceptable con tu Muro de Viento; evita cruzar las paredes de espadas.' }
    ]
  },
  {
    enemyId: 'Katarina',
    enemyName: 'Katarina',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Castígala desde nivel 1, corta su R con Q3 y bloquea el rebote de su Q con tu Muro de Viento (W) para negarle la daga en el suelo.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 6333, 3026]
    },
    explanation: {
      laning: 'Yasuo es uno de los peores enfrentamientos para Katarina en fase de líneas. Desde nivel 1 puedes negarle el farmeo de los súbditos cuerpo a cuerpo usando Q y autoataques, y cuando intente farmear a distancia con su Q (Hoja Rebotante), puedes interceptarla con Muro de Viento (W) para eliminar la daga antes de que caiga al suelo. Nunca camines sobre una daga caída ni uses tu Q3 sin haberla visto gastar su E (Shunpo). A nivel 6, guarda un tornado cargado o un EQ3 listo para cancelar de inmediato su Loto Mortal (R).',
      midLate: 'La única forma en que Katarina vuelve al partido es mediante roams a bot o peleas caóticas en el río donde consiga resets. Mantén control de visión en el río, pushea rápido las oleadas cuando desaparezca y síguela o castiga su torre con placas. En peleas de equipo, si Katarina salta sobre tus carries y canaliza su R, tu Q3 instantáneo o tu W (que bloquea las dagas de su R hacia tus aliados) destruyen por completo su impacto.',
      tips: [
        'Tu Muro de Viento (W) detiene las dagas lanzadas por la definitiva (R) de Katarina y también destruye su Q antes de que genere la daga en el suelo.',
        'Cuando Katarina use W en medio de un trade para ganar velocidad y dejar una daga, usa tu E sobre ella o un súbdito para salir del radio de recogida.',
        'Mantén 1-2 stacks de Q cargados en escaramuzas para tener tu Q3 disponible de inmediato y cortar su R en el primer segundo de canalización.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Hoja Rebotante', cd: '11s - 7s', note: 'Bloqueable con W; si choca con el muro, no cae ninguna daga al piso.' },
      { key: 'W', name: 'Preparación', cd: '15s - 11s', note: 'Deja una daga debajo de ella; sal de esa zona con tu E antes de que explote.' },
      { key: 'E', name: 'Shunpo', cd: '14s - 8s (reset con daga)', note: 'Si salta sin recoger daga, tiene un enfriamiento largo de 14s en early.' },
      { key: 'R', name: 'Loto Mortal', cd: '90s - 45s', note: 'Cancélala al instante con Q3 y bloquea sus cuchillas con tu W.' }
    ]
  },
  {
    enemyId: 'Leblanc',
    enemyName: 'LeBlanc',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Usa Segundo Aire y Coraza Ósea para sobrevivir su poke, bloquea su E y su Q con Muro de Viento (W) y predice el regreso de su W.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'LeBlanc intenta romper tu escudo pasivo con un ataque básico y luego castigarte con Q-W o E en niveles tempranos, aprovechando su amenaza de gank excelente. En niveles 1-3, juega detrás de la oleada y usa E sobre un súbdito apenas la veas lanzarse con Distorsión (W) para evitar el daño de impacto; si además bloqueas su cadena (E) o su sello (Q) con tu Muro de Viento (W), pierde casi todo su combo. En cuanto LeBlanc gasta su W (18s en rango 1) para limpiar o pokearte, tienes el control de la oleada para empujar rápido y buscarle un trade o generar prioridad en el río.',
      midLate: 'En mid game, LeBlanc sufre muchísimo para limpiar oleadas grandes sin gastar W+R, mientras que tú empujas rapidísimo con Q y E. Aprovecha esa diferencia de tempo para rotar primero o forzar torres en sidelane, pero mantén wards profundos para que no te embosque con doble cadena desde niebla. En peleas de equipo, usa tu W frente a tus carries para bloquear su Q-R y castiga la marca de regreso de su Distorsión con un Q3 precalculado.',
      tips: [
        'Cuando LeBlanc use W hacia ti en un intercambio, deja tu cursor listo sobre su sello de retorno para lanzarle el tornado o esperarla con EQ si vuelve.',
        'Tu Muro de Viento (W) bloquea tanto la Q como las Cadenas Etéreas (E/RE) de LeBlanc; guárdalo específicamente para la cadena en los all-ins.',
        'No persigas a su clon tras activar su pasiva si no sabes cuál es: el clon no aplica marcas ni mantiene efectos de mejoras/ignite visuales consistentes (el verdadero conserva el último buff o marca de Q).'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sello de Malicia', cd: '6s', note: 'Proyectil bloqueable con W; si bloqueas la Q antes de que detone, cortas su burst.' },
      { key: 'W', name: 'Distorsión', cd: '18s - 10s', note: 'Enfriamiento altísimo en niveles bajos; su única herramienta de escape y limpieza.' },
      { key: 'E', name: 'Cadenas Etéreas', cd: '14s - 11s', note: 'Prioridad absoluta para tu W o esquiva con E sobre súbditos.' },
      { key: 'R', name: 'Mímica', cd: '50s - 30s', note: 'Enfriamiento muy bajo desde nivel 6; respeta siempre su doble W o doble E.' }
    ]
  },
  {
    enemyId: 'Lissandra',
    enemyName: 'Lissandra',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Respeta su doble CC y gank setup con el jungla enemigo, compra Mercurios/Final del Ingenio y fuerza trades cuando gaste su W.',
    spells: ['SummonerFlash', 'SummonerBoost'],
    runes: {
      primaryTree: 8000,
      keystone: 8021,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8242],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3111,
      core: [3153, 6673, 3031],
      situational: [3091, 3139, 3156]
    },
    explanation: {
      laning: 'Lissandra es un counter clásico de Yasuo porque su W (Anillo de Escarcha) inmoviliza instantáneamente tu dash de E y su R es un stun point-and-click que atraviesa tu Muro de Viento (W). En niveles 1-2, evita pararte detrás de tus propios súbditos para no recibir el fragmento extendido de su Q y busca trades cortos únicamente cuando la veas gastar Q sobre la oleada. Nunca te lances sobre ella a ciegas sin saber dónde está el jungla enemigo, ya que W + R te deja vendido durante más de 2.5 segundos. Con Purificar y Sobre la Marcha mantienes la vida alta y puedes limpiar su R o su W para castigarla si se sobreextiende.',
      midLate: 'En mid-late game, Lissandra aporta muchísimo más valor en escaramuzas caóticas con E-W-R sobre ti, así que tu mejor estrategia es presionar la sidelane con Final del Ingenio / Cimitarra Mercurial para obligarla a defender sola, donde Yasuo le gana en daño sostenido. En peleas de equipo, espera a que gaste su W y su R (ya sea ofensiva o sobre sí misma) antes de gastar tu R o comprometer tu Destello.',
      tips: [
        'Tu Muro de Viento (W) bloquea la Q y la garra de la E de Lissandra (aunque ella aún puede reactivarla si no toca el muro, o mejor aún, desaparece si la bloqueas antes de que viaje lejos), pero NO bloquea su W ni su R.',
        'Lleva Purificar o compra Fajín de Mercurio (Cimitarra Mercurial) en partidas con jungla agresivo para salir de su R instantáneamente y seguir pegando.',
        'Si Lissandra usa E para intentar escapar, guarda un tornado o sigue el desplazamiento de la garra con tu E sobre súbditos para cortarle la ruta.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Fragmento de Hielo', cd: '8s - 4s', note: 'Se alarga al golpear un súbdito; muévete a los lados de la oleada para evitar el poke.' },
      { key: 'W', name: 'Anillo de Escarcha', cd: '12s - 8s', note: 'Inmovilización instantánea que corta tu E; espera que la gaste para volver a entrar.' },
      { key: 'E', name: 'Camino Glacial', cd: '24s - 12s', note: 'Enfriamiento enorme en early; si la usa ofensivamente, tienes 20s sin su escape.' },
      { key: 'R', name: 'Tumba Helada', cd: '120s - 80s', note: 'Stun instantáneo en ti o invulnerabilidad en ella; ten paciencia en teamfights.' }
    ]
  },
  {
    enemyId: 'Lux',
    enemyName: 'Lux',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Presiona la línea desde nivel 1, usa súbditos para esquivar su E y guarda siempre el Muro de Viento (W) para su cárcel (Q).',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'Lux intentará pokearte desde el rango seguro con su E (Singularidad Brillante) y detonar su pasiva con autoataques. Mantén el escudo pasivo cargado moviéndote constantemente y párate fuera de tus súbditos para obligarla a elegir entre farmear o desgastarte. A partir de nivel 2-3, tu E entre los súbditos hace casi imposible que acierte su Q (Hechizo Luminoso) de forma limpia, y si bloqueas esa Q con tu Muro de Viento (W), Lux queda totalmente indefensa para un all-in largo hasta su torre. Si te atrapa con Q a nivel 6, su combo Q-E-R puede matarte de un golpe si estás bajo el 65% de vida.',
      midLate: 'En mid game, Lux limpia oleadas en un segundo con E+R cada 30 segundos y evita acercarse a ti en sidelane. Controla la visión de las entradas de jungla para evitar recibir una Q desde niebla mientras empujas, y en peleas de equipo usa tu Muro de Viento para cortar por completo sus proyectiles Q, E y escudo W hacia tu equipo (tu W NO bloquea el láser de su R).',
      tips: [
        'Tu Muro de Viento (W) bloquea la Q, la E (mientras viaja antes de aterrizar) y la W de Lux, pero NO detiene su definitiva (Chispa Final).',
        'Si Lux lanza su E detrás de ti para empujarte hacia adelante, usa tu E hacia un súbdito lateral en lugar de caminar recto hacia su cárcel Q.',
        'Cuando Lux gaste su Q para protegerse o buscar pick, tienes 11 segundos donde es un blanco gratuito para usar EQ3 + R.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Hechizo Luminoso', cd: '11s - 9s', note: 'Su única defensa real contra tu E; bloquéala con W y haz all-in inmediato.' },
      { key: 'W', name: 'Barrera Prismática', cd: '14s - 10s', note: 'Proyectil bloqueable con W si lo interceptas antes de que salga o regrese.' },
      { key: 'E', name: 'Singularidad Brillante', cd: '10s - 8s', note: 'Ralentiza en área; si la tira sobre la oleada, aprovecha para entrar por el otro costado.' },
      { key: 'R', name: 'Chispa Final', cd: '60s - 40s', note: 'Ignora Muro de Viento y tiene enfriamiento bajísimo; esquiva lateralmente con E si estás libre.' }
    ]
  },
  {
    enemyId: 'Malzahar',
    enemyName: 'Malzahar',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Rompe su escudo pasivo con Q antes de lanzar Q3, limpia sus Voidlings con Q/E y compra Cimitarra Mercurial si te enfoca en teamfights.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3139, 3091, 3026]
    },
    explanation: {
      laning: 'Malzahar juega a no interactuar contigo empujando con E+W desde atrás, mientras su escudo pasivo (Alteración del Vacío) anula por completo tu levantamiento de Q3 si no lo rompes primero. En niveles 1-5 eres mucho más fuerte: limpia de inmediato sus insectos (W) con una sola Q o E para quitarle el push y rompe su pasiva con una Q normal o autoataque antes de buscar un trade largo. Al llegar al nivel 6, ten mucho cuidado con los ganks del jungla rival porque la R de Malzahar (Tenaza Infernal) ignora tu Muro de Viento y te inmoviliza durante 2.5 segundos bajo su torre o en medio de la línea.',
      midLate: 'En sidelane, Malzahar no puede igualar tu velocidad de duelo si tienes Fajín de Mercurio / Cimitarra Mercurial para romper su R al instante y seguir pegando con robo de vida. En peleas de equipo, jamás seas el primer objetivo en entrar sin Fajín o sin haber visto a Malzahar gastar su R sobre otro campeón; puedes interrumpir la canalización de su R si lanzas tu tornado justo antes de que te suprima o si un aliado lo levanta.',
      tips: [
        'Rompe siempre el escudo pasivo de Malzahar con una Q1/Q2 o E antes de lanzar tu Q3, o el tornado no lo levantará ni te dejará usar tu R.',
        'Puedes lanzar tu Q3 en la dirección hacia donde Malzahar avanza justo cuando presientes su R: si el tornado lo golpea mientras te canaliza, cancela su definitiva.',
        'La Q (Llamado del Vacío) de Malzahar silencia e ignora tu Muro de Viento (W); esquívala lateralmente con tu E sobre súbditos.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Llamado del Vacío', cd: '6s', note: 'Silencio en área horizontal que reinicia su E; no bloqueable con W.' },
      { key: 'W', name: 'Enjambre del Vacío', cd: '8s', note: 'Mata los insectos con una Q rápida para ganar oro gratis y negarle el empuje.' },
      { key: 'E', name: 'Visiones Maléficas', cd: '15s - 7s', note: 'No te acerques a un súbdito a punto de morir con E para no contagiarte.' },
      { key: 'R', name: 'Tenaza Infernal', cd: '140s - 80s', note: 'Supresión point-and-click; respeta ganks hasta tener Fajín o ventaja masiva.' }
    ]
  },
  {
    enemyId: 'Orianna',
    enemyName: 'Orianna',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Sobrevive al hostigamiento inicial con Segundo Aire, usa E para cruzar la bola y coloca tu Muro de Viento (W) para detener su Q en vuelo.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'Orianna tiene un control de espacio brutal en niveles 1-4 gracias a los autoataques potenciados de su pasiva y el bajo enfriamiento de su Q (Orden: Atacar). No regales vida innecesaria en nivel 1 por un súbdito mago; espera el nivel 2-3 para usar tu E en diagonal sobre los súbditos y superar el radio de su bola. Una mecánica fundamental es que tu Muro de Viento (W) detiene en seco la bola de Orianna mientras viaja por su Q, dejándola atrapada frente al muro y arruinando su posicionamiento para W o R. Una vez que consigas cerrar distancia con Compás Letal, Orianna no tiene movilidad y debe gastar Destello o morir.',
      midLate: 'En mid y late game, Orianna buscará combinaciones de R (Onda de Choque) sobre un iniciador aliado, mientras tú quieres aislarla en sidelane o encontrar un buen ángulo de flanco. En peleas grupales, evita agruparte con tus compañeros encima de la bola y usa tu Muro de Viento en el momento en que intente lanzar su Q hacia tu backline para neutralizar la ubicación de su R.',
      tips: [
        'Tu Muro de Viento (W) bloquea el desplazamiento de la bola cuando Orianna usa Q (Orden: Atacar) y E (Orden: Proteger), frenándola en el muro.',
        'En nivel 6, guarda un dash de E disponible o el Destello para salir del círculo de su R (Onda de Choque) durante su animación de 0.75 segundos.',
        'Mantente en constante movimiento diagonal: su Q es mucho más fácil de esquivar si no estás quieto atacando súbditos.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Orden: Atacar', cd: '6s - 3s', note: 'La bola se frena contra tu Muro de Viento; entra cuando la haya desplazado lejos.' },
      { key: 'W', name: 'Orden: Disonancia', cd: '7s', note: 'Te ralentiza y la acelera; no la persigas sin súbditos tras que la active.' },
      { key: 'E', name: 'Orden: Proteger', cd: '9s', note: 'Escudo y armadura/MR pasiva mientras lleva la bola consigo.' },
      { key: 'R', name: 'Orden: Onda de Choque', cd: '110s - 80s', note: 'Cancela animaciones; atento cuando la bola esté sobre ti o sobre el tanque enemigo.' }
    ]
  },
  {
    enemyId: 'Pantheon',
    enemyName: 'Pantheon',
    lane: 'Mid / Top',
    difficulty: 5,
    summary: 'Matchup de supervivencia extrema: juega con Sobrelamarcha/Segundo Aire, congela cerca de torre y no pelees nunca contra su E frontal ni su W potenciada.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8021,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8444],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3047,
      core: [3153, 6673, 3031],
      situational: [6333, 3026, 3143]
    },
    explanation: {
      laning: 'Pantheon es uno de los mayores counters directos de Yasuo en fase de líneas. Su W (Salto del Escudo) es un stun point-and-click inbloqueable que rompe tu escudo pasivo y descarga al instante su Q potenciada y su E (Asalto Égida), bloqueando todo tu daño de respuesta. En niveles 1-5 tu única meta es farmear sin morir: cede los primeros 3 súbditos si es necesario, usa tu Q al máximo rango y mantén la oleada cerca de tu torre. Puedes bloquear la Q lanzada (a distancia) con Muro de Viento (W), pero no la Q rápida cuerpo a cuerpo. Tu punto de inflexión llega al conseguir Punteras de Acero Revestidas + primer ítem completo y nivel 6-9, donde tu R tiene valor de combate real mientras la R de Pantheon es solo utilidad global.',
      midLate: 'En mid game, si Pantheon no sacó ventaja masiva en línea, Yasuo lo supera drásticamente en sidelane a partir de 2 ítems (Rey Arruinado + Arcoescudo/Filo Infinito), siempre que uses tu E para atravesarlo y pegarle por la espalda cuando levante su escudo (E). En teamfights, mantén comunicación de su R (Gran Descarga Estelar) para castigar sus rotaciones tirando torres o llegando antes con Teletransporte.',
      tips: [
        'Cuando Pantheon active su E (escudo direccional), usa tu E directamente sobre él para atravesarlo y quedar a su espalda: ahí le infliges daño completo.',
        'Tu Muro de Viento (W) solo bloquea la lanza cargada que Pantheon arroja a distancia, NO bloquea su tap-Q de corto alcance ni su W.',
        'No fuerces trades antes de nivel 6 con Coraza Ósea caída; tu verdadera ventaja de duelo nace cuando su R no aporta daño directo en un 1v1 cerrado.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Lanza Cometa', cd: '11s - 8s (50% menos en tap)', note: 'Cuerpo a cuerpo vuelve cada 4 segundos; respeta su rango cuando tenga 4-5 cargas.' },
      { key: 'W', name: 'Salto del Escudo', cd: '13s - 9s', note: 'Stun garantizado que inicia su combo; si lo gasta en un súbdito o aliado, respira.' },
      { key: 'E', name: 'Asalto Égida', cd: '22s - 16s', note: 'Enfriamiento altísimo; atraviesa su modelo con tu E para seguir haciéndole daño.' },
      { key: 'R', name: 'Gran Descarga Estelar', cd: '180s - 150s', note: 'Amenaza global constante; avisa al instante a tus líneas laterales al desaparecer.' }
    ]
  },
  {
    enemyId: 'Qiyana',
    enemyName: 'Qiyana',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Castiga sus niveles 1-2 sin piedad, bloquea su Q de hielo/roca y su R con Muro de Viento (W), y evita pelear pegado a las paredes del río.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3026, 3072]
    },
    explanation: {
      laning: 'A nivel 1 y 2, Qiyana prácticamente no existe frente a Yasuo: zoneala de los súbditos cuerpo a cuerpo y acumula ventaja de oro y experiencia antes de que alcance su nivel 3. Desde nivel 3 en adelante, respeta su combo con elemento de Hielo (root) o Arbusto (invisibilidad) y nunca te quedes bajo el 50% de vida porque su Q de Roca ejecuta rápido. El Muro de Viento (W) es devastador aquí porque bloquea tanto sus Q elementales como la onda expansiva inicial de su R (Talento Supremo). Si bloqueas su primer combo y mantienes Coraza Ósea activa, le ganarás todos los duelos largos con Compás Letal.',
      midLate: 'En mid game, Qiyana buscará escaramuzas en los pasillos de la jungla o cerca del Dragón/Barón donde su definitiva es letal contra muros. En sidelane abierta tienes total superioridad de 1v1 si no le das terreno estrecho. En teamfights, posiciona tu W perpendicular a los muros donde ella intente lanzar su R para impedir que la onda viaje y aturda a tu equipo.',
      tips: [
        'Tu Muro de Viento (W) detiene las Q elementales de Qiyana y también la onda de viento de su definitiva (R) antes de que impacte en una pared.',
        'Cuando Qiyana tire Q de Arbusto y se vuelva invisible en el verde, camina fuera del círculo de humo o lanza tu Q3 hacia la salida hacia su torre.',
        'No pelees cerca de las paredes laterales de Mid a nivel 6 si no tienes el Destello o tu Muro de Viento disponible.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Filo de Ixtal', cd: '7s', note: 'Proyectil bloqueable con W; en cuanto gaste su elemento y su W para recargar, ataca.' },
      { key: 'W', name: 'Terramorfosis', cd: '7s', note: 'Pequeño dash y reinicio de Q; fíjate siempre qué elemento tiene equipado en su arma.' },
      { key: 'E', name: 'Osadía', cd: '11s - 7s', note: 'Dash fijo hacia ti; si la usas para predecir tu Q3 sobre ti mismo, la conectarás seguro.' },
      { key: 'R', name: 'Talento Supremo', cd: '120s', note: 'Bloqueable con tu W; evita quedar pegado a muros o al río.' }
    ]
  },
  {
    enemyId: 'Renekton',
    enemyName: 'Renekton',
    lane: 'Mid / Top',
    difficulty: 5,
    summary: 'Matchup brutal donde su W potenciada rompe tu escudo y te stunea: abusa únicamente en nivel 1 antes de que tenga furia, luego freezea y escala.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3047,
      core: [3153, 6673, 3031],
      situational: [3033, 6333, 3143]
    },
    explanation: {
      laning: 'Renekton es otro counter directo durísimo para Yasuo porque su W potenciada (50+ de furia) rompe por completo escudos —incluyendo tu pasiva y Arcoescudo Inmortal— antes de aplicar el daño y aturdirte por 1.5 segundos. La única ventana clara de abuso está en nivel 1 con Compás Letal si empieza con Q y tiene 0 de furia; castígalo fuerte antes de que suba a nivel 2. Del nivel 3 en adelante, jamás intercambies cerca de él si tiene la barra de furia roja; mantén la oleada congelada frente a tu torre para farmear con seguridad con Q y esperar ayuda de tu jungla o tu pico de 2-3 ítems.',
      midLate: 'En mid y late game, Renekton decae en duelos puros frente a Yasuo si consigues Rey Arruinado + Filo Infinito + Recordatorio Letal (o Baile de la Muerte) y evitas recibir su combo completo en desventaja de furia. En peleas de equipo, no entres primero si Renekton está guardando su W para ti; deja que gaste su stun en tu frontlane y luego entra con R para limpiar la pelea.',
      tips: [
        'Recuerda que la W potenciada (50 de furia) de Renekton destruye tanto tu escudo pasivo como Arcoescudo Inmortal antes de hacer daño: no confíes en el escudo para salvarte.',
        'Juega alrededor de su E (Cortar y Trocear): si Renekton gasta E1-W-Q-E2 para hacer un trade corto, no puedes alcanzarlo; en cambio, si falla el E1 en un súbdito, tienes 16 segundos para castigarlo.',
        'Tu Muro de Viento (W) es prácticamente inútil en el 1v1 contra Renekton; en teamfights guárdalo para los proyectiles de sus compañeros.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sacrificio de los Mansos', cd: '7s', note: 'Se cura más golpeando campeones; evita quedar cerca de él junto a tus súbditos.' },
      { key: 'W', name: 'Depredador Implacable', cd: '16s - 8s', note: 'Si la gasta en un súbdito, tienes 15 segundos reales para buscar un trade con Q y E.' },
      { key: 'E', name: 'Cortar y Trocear', cd: '16s - 12s', note: 'Enfriamiento largo en early; sin ella no tiene movilidad para perseguirte o huir.' },
      { key: 'R', name: 'Dominus', cd: '120s - 80s', note: 'Le otorga vida instantánea y genera furia continua; no intentes divearlo con R lista.' }
    ]
  },
  {
    enemyId: 'Riven',
    enemyName: 'Riven',
    lane: 'Top / Mid',
    difficulty: 4,
    summary: 'Gana el duelo a nivel 1 antes de que tenga todas sus habilidades, kitea sus cargas de Q con tus dashes en la oleada y arma Punteras de Acero temprano.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3047,
      core: [3153, 6673, 3031],
      situational: [6333, 3026, 3143]
    },
    explanation: {
      laning: 'Es un duelo mecánico muy intenso que favorece a Riven en niveles 3-6 si peleas quieto, pero donde Yasuo tiene herramientas claras si controla el espacio de la oleada. A nivel 1, si Riven no extiende sus Q correctamente, Compás Letal con Q te permite ganar el trade inicial si evitas su tercer salto (Q3). Entre niveles 3 y 6, usa tus súbditos con E para mantenerte fuera del alcance de su W (Estallido de Ki) y Q3; en el segundo en que Riven gasta sus tres cargas de Q y su E para acercarse, queda completamente sin daño ni movilidad por 6-8 segundos y debes castigarla. Con tu Muro de Viento (W) puedes bloquear la onda de viento de su definitiva (R2 - Cuchillada de Viento).',
      midLate: 'En sidelane con Rey Arruinado + Punteras de Acero + Filo Infinito, Yasuo puede ganarle el 1v1 si bloqueas su R2 con tu Muro de Viento y no te comes todo su combo W-R2 sin respuesta. No la persigas en la jungla sin oleada, ya que Riven te superará en movilidad sobre muros. En teamfights, corta su entrada con tu tornado cuando salte hacia tus carries y bloquea su R2 si está ejecutando a alguien.',
      tips: [
        'Tu Muro de Viento (W) bloquea por completo la R2 (Cuchillada de Viento) de Riven; guárdalo para cuando bajes del 40% de vida en un all-in.',
        'Cuando Riven use Q1-Q2 para acercarse, usa tu E sobre un súbdito hacia atrás para que su Q3 golpee al vacío y luego vuelve a entrar con E-Q.',
        'Armar Punteras de Acero Revestidas en el primer back reduce brutalmente el daño de sus autoataques cancelados por pasiva.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Alas Rotas', cd: '13s', note: 'Cuenta sus 3 saltos; cuando termine la Q3 y vuelva a enfriamiento, es tu ventana para tradear.' },
      { key: 'W', name: 'Estallido de Ki', cd: '11s - 7s', note: 'Stun instantáneo de área corta; evita quedarte pegado cuando recargue Q.' },
      { key: 'E', name: 'Valor', cd: '10s - 6s', note: 'Escudo y dash corto; espera a que expire su escudo antes de descargar Q3.' },
      { key: 'R', name: 'Espada del Exilio / Cuchillada', cd: '120s - 60s', note: 'Su R2 es un proyectil bloqueable por tu Muro de Viento.' }
    ]
  },
  {
    enemyId: 'Sylas',
    enemyName: 'Sylas',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Abusa de niveles 1-2, bloquea su E2 (cadenas) con tu Muro de Viento (W) o esquívala detrás de súbditos y corta su curación con Cortacuras temprano.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3033, 3091, 6333]
    },
    explanation: {
      laning: 'Yasuo tiene un gran potencial de bola de nieve contra Sylas en los primeros niveles si evitas darle trades gratuitos. A nivel 1-2, Sylas tiene enfriamientos muy altos y poco push; mantén la presión con Q y autoataques. Desde nivel 3, el enfrentamiento gira alrededor de su E2 (Rapto): si te conectan las cadenas, Sylas garantiza su combo completo con W de curación y pasiva. Usa los súbditos como escudo o bloquea las cadenas de su E2 (y la R de Yasuo que te robe) con tu Muro de Viento (W). Recuerda que el robo de R de Sylas sobre tu definitiva funciona incluso si él levanta a alguien con tu tornado o con su propia E2.',
      midLate: 'En sidelane, un Llamado del Verdugo temprano (para Recordatorio Letal después) anula por completo la curación engañosa de su W y te asegura la victoria en el 1v1 con Rey Arruinado + Filo Infinito. En peleas de equipo, ten en cuenta que Sylas usará tu propia R (o una definitiva mejor de tus aliados) para iniciar; mantén un Muro de Viento listo para bloquear el tornado que te robe o las cadenas de E2.',
      tips: [
        'Tu Muro de Viento (W) bloquea tanto las cadenas de la E2 de Sylas como la definitiva robada si te roba un proyectil o tu propio tornado.',
        'Compra Llamado del Verdugo temprano después de Botas/Vampírico si planeas forzar all-ins constantes contra su W maximizada.',
        'Mantén siempre un súbdito aliado entre Sylas y tú cuando lo veas hacer su primer dash (E1), obligándolo a gastar el ángulo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Azote de Cadenas', cd: '11s - 7s', note: 'La segunda explosión hace el daño principal; usa E para salir del cruce en el piso.' },
      { key: 'W', name: 'Matarreyes', cd: '12s - 6s', note: 'Dash point-and-click con gran curación; no te confíes diveándolo con poca vida.' },
      { key: 'E', name: 'Fuga / Rapto', cd: '13s - 9s', note: 'Su E2 es bloqueable por tu W y por súbditos; si la falla pierde el intercambio.' },
      { key: 'R', name: 'Usurpación', cd: '80s - 40s', note: 'Si roba tu R, podrá activarla con el levantamiento de su propia E2.' }
    ]
  },
  {
    enemyId: 'Syndra',
    enemyName: 'Syndra',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Bloquea su E (Dispersar a los Débiles) y su R con Muro de Viento (W), usa E diagonal para esquivar sus Q y castígala tras gastar el empujón.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'Syndra es un lane bully constante en niveles 1-4 si te quedas quieto dando últimos golpes, porque su Q (Esfera Oscura) sale sin detener su movimiento. Juega con Segundo Aire y Escudo de Doran para absorber el desgaste temprano, y empieza a forzar trades a partir de nivel 3 entrando con E en ángulo diagonal. El momento decisivo del matchup es bloquear el combo Q+E de Syndra con tu Muro de Viento (W): si tu muro intercepta la esfera empujada por su E, la esfera se frena y Syndra pierde su única herramienta de defensa por 17 segundos. A nivel 6, tu Muro de Viento también puede detener las esferas de su definitiva (Poder Desatado) si lo lanzas de inmediato al ver la animación.',
      midLate: 'En mid y late game, Syndra buscará un E a larga distancia para atrapar a tus carries o borrarte si entras sin tu Muro de Viento disponible. Presiona las líneas laterales donde su falta de movilidad te permite forzarle el Destello cada vez que pise demasiado adelante. En teamfights, posiciona tu W frente a tus tiradores cuando Syndra quiera descargar su E o su R para anular su impacto explosivo.',
      tips: [
        'Tu Muro de Viento (W) frena tanto las esferas empujadas por su E (cortando el stun) como todas las esferas de su definitiva (R).',
        'Su E tiene 17 segundos de enfriamiento en rango 1: en cuanto la gaste para alejarte o intentar stunearte, vuelve a entrar con E en el siguiente súbdito.',
        'Mantén tu E lista en la línea de súbditos para cruzar detrás de ella si intenta alinear Q-E; su empujón es cónico hacia adelante.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Esfera Oscura', cd: '7s', note: 'Daño constante de poke; muévete al azar y nunca te pares encima de súbditos con poca vida.' },
      { key: 'W', name: 'Fuerza de Voluntad', cd: '12s - 8s', note: 'Lanza una esfera o súbdito; el impacto es bloqueable/esquivable con dash lateral.' },
      { key: 'E', name: 'Dispersar a los Débiles', cd: '17s', note: 'Enfriamiento altísimo; si lo bloqueas con W o lo esquivas, es muerte segura.' },
      { key: 'R', name: 'Poder Desatado', cd: '120s - 80s', note: 'Las esferas son proyectiles bloqueables por tu Muro de Viento (W).' }
    ]
  },
  {
    enemyId: 'Talon',
    enemyName: 'Talon',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Respeta su combo nivel 2 de W2 + Q + Prender, bloquea su W con Muro de Viento (W) y castiga sus roams con presión constante de oleadas.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3026, 3072]
    },
    explanation: {
      laning: 'Talon tiene uno de los niveles 2 más letales del juego si logra conectarte ambas idas y vueltas de su W (Rastrillar) junto a Q cuerpo a cuerpo y su pasiva de sangrado. En niveles 1-2, evita recibir la vuelta de su W usando E sobre un súbdito hacia un lado o bloqueando las cuchillas directamente con tu Muro de Viento (W) a partir de nivel 3. Si evitas la tercera marca de su pasiva, Yasuo gana todos los intercambios extendidos gracias a Compás Letal y Coraza Ósea. Cuando Talon llegue a nivel 6 o consiga Hidra Profana / Tiamat, intentará limpiar la oleada en dos segundos para saltar muros hacia bot o top.',
      midLate: 'En mid game, controla la visión en los ríos y pinguea inmediatamente cuando Talon salga de línea; si no puedes seguirlo por sus saltos de muro (E), destroza la torre de Mid para castigar su tempo. En duelos 1v1 en sidelane, Yasuo con Arcoescudo Inmortal y Baile de la Muerte gana con facilidad si bloqueas las dagas de su R o W con tu Muro de Viento.',
      tips: [
        'Tu Muro de Viento (W) destruye todas las cuchillas de la W (Rastrillar) de Talon y también bloquea el anillo de cuchillas de su definitiva (R) cuando sale o regresa hacia ti.',
        'Mantén siempre la cuenta de sus marcas pasivas: si tienes 2 stacks encima, retrocede con E de inmediato para que no te active el sangrado.',
        'Lanza tu Q3 hacia la dirección obvia hacia su torre o el muro más cercano cuando se vuelva invisible con su R.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Diplomacia Noxiana', cd: '8s - 6s', note: 'Crítico si se lanza cuerpo a cuerpo; mantén distancia o interrumpe su W primero.' },
      { key: 'W', name: 'Rastrillar', cd: '9s - 7s', note: 'Proyectil clave a bloquear con tu W para negarle stacks de pasiva y limpieza.' },
      { key: 'E', name: 'Sendero del Asesino', cd: '2s (Enfriamiento por muro)', note: 'Cada pared tiene su propio enfriamiento alto; no lo persigas por muros ya saltados.' },
      { key: 'R', name: 'Asalto de Sombras', cd: '100s - 60s', note: 'Las cuchillas se detienen en tu Muro de Viento; ten cuidado con el daño al reaparecer.' }
    ]
  },
  {
    enemyId: 'TwistedFate',
    enemyName: 'Twisted Fate',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Bloquea su Carta Dorada (W) con el Muro de Viento (W) para forzar all-ins libres, controla la oleada y castiga sus rotaciones con R.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3139, 3026]
    },
    explanation: {
      laning: 'Twisted Fate no tiene herramientas para empatar el duelo contra Yasuo si administras bien tu Muro de Viento (W). En niveles 1-2, evita pararte junto a tus súbditos para no comerte Cartas Rojas gratis y espera el nivel 2-3 para amenazarlo cada vez que gire las cartas de su W. La regla de oro es sencilla: guarda tu Muro de Viento exclusivamente para cuando seleccione la Carta Dorada y haga la animación de lanzamiento; al bloquearla, Twisted Fate queda sin defensa alguna y debe gastar Destello o morir. Respeta únicamente cuando tenga Carta Dorada lista y el jungla enemigo no esté localizado en el mapa.',
      midLate: 'A partir de nivel 6, Twisted Fate intentará empujar rápido con Q + Carta Roja para desaparecer y usar su R (Destino) hacia las calles laterales. Mantenlo bajo presión constante en la línea para que cada rotación le cueste oleadas enteras y placas de torre, o sigue su ruta en sidelane donde tu 1v1 lo destruye sin siquiera necesitar ulti si bloqueas su W.',
      tips: [
        'Tu Muro de Viento (W) bloquea todas las cartas de su W (Azul, Roja y Dorada) además de los tres proyectiles de su Q (Comodines).',
        'Fíjate en la barra de estado o sobre la cabeza de TF: en el instante en que bloquea la Carta Dorada, pon tu W frente a él o quédate pegado a un súbdito para evitar la ruta de gank.',
        'Si Twisted Fate intenta hacer Destino (R) frente a ti bajo torre, lánzale un tornado rápido (EQ3) para interrumpir su canalización.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Comodines', cd: '6s', note: 'Tres cartas muy lentas; esquívalas caminando o bloquea con W si vienen en un trade.' },
      { key: 'W', name: 'Escoge una Carta', cd: '6s', note: 'Su única defensa; si la gasta en Azul/Roja sobre súbditos, haz all-in inmediato.' },
      { key: 'E', name: 'Baraja Marcada', cd: 'Pasiva (4to ataque)', note: 'Te da señal visual cuando está cargada para pokearte junto al escudo pasivo.' },
      { key: 'R', name: 'Destino', cd: '180s - 120s', note: 'Canalización interrumpible con tu Q3; avisa al equipo en cuanto desaparezca de visión.' }
    ]
  },
  {
    enemyId: 'Vex',
    enemyName: 'Vex',
    lane: 'Mid',
    difficulty: 4,
    summary: 'No spamees E sobre súbditos cuando su pasiva (Miedo) esté cargada; bloquea su Q y su R con Muro de Viento (W) y tradea en las ventanas sin pasiva.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3111,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'Vex está diseñada específicamente para castigar la movilidad continua: cada vez que usas tu E, aplicas una marca de Pesadumbre que ella detona con autoataques o habilidades para infligir daño extra y reducir el enfriamiento de su barra de Miedo (Pasiva). En niveles 1-5, juega paciente y camina en lugar de usar E innecesariamente para farmear, reduciendo al mínimo las marcas que le regalas. En cuanto Vex gaste su barra roja de Miedo con una Q o E sobre la oleada, tienes una ventana clara donde puedes entrar con tu E, bloquear su siguiente Q o R con Muro de Viento (W) y ganar el intercambio largo.',
      midLate: 'En mid y late game, Vex buscará cazar a los carries o seguir tus entradas con su R (Aumento de Sombras). Puedes interceptar el proyectil de su R con tu Muro de Viento (W) si reaccionas rápido, anulando su vuelo hacia ti o tus aliados. En teamfights, mantén la disciplina de no gastar tu E alrededor de ella mientras tenga el miedo cargado, o su W instantánea cortará tu Keyblade en seco.',
      tips: [
        'Tu Muro de Viento (W) bloquea su Q (Rayo Mistral) y el proyectil de su definitiva (R), aunque su W (Espacio Personal) y su E en el piso ignoran el muro.',
        'Mira siempre la barra debajo de la vida de Vex: si está llena (Miedo listo), jamás uses tu E en línea recta hacia ella porque su W instantánea te cortará el dash.',
        'Cuando Vex gaste su pasiva intentando pokearte con Q desde lejos, usa tu E sobre súbditos para forzarle un trade largo antes de que recargue el miedo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Rayo Mistral', cd: '8s - 4s', note: 'Lenta al inicio, rápida al final; bloqueable con W y fácil de esquivar lateralmente.' },
      { key: 'W', name: 'Espacio Personal', cd: '16s - 12s', note: 'Escudo y daño instantáneo alrededor; si la usa con Miedo, te frena cualquier dash.' },
      { key: 'E', name: 'Ocaso Desalentador', cd: '13s', note: 'Aplica Pesadumbre y ralentiza; sal de la zona o aprovéchala para entrar si gasta el Miedo.' },
      { key: 'R', name: 'Aumento de Sombras', cd: '140s - 100s', note: 'Proyectil de largo alcance bloqueable con tu W antes de que marque a alguien.' }
    ]
  },
  {
    enemyId: 'Viktor',
    enemyName: 'Viktor',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Sobrevive su poke de Q-E en los primeros niveles con Segundo Aire, usa tu W para cortar la segunda fase de su E y castígalo en trades largos.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3026]
    },
    explanation: {
      laning: 'Viktor es muy molesto en niveles 1-3 porque su Q le da escudo para ganar intercambios cortos y su láser (E) puede golpearte desde muy lejos si no mantienes la distancia de la oleada. Deja que la primera oleada empuje un poco si empieza con Q + Invocación de Aery y mantén Segundo Aire + Escudo de Doran trabajando para ti. A partir de nivel 3, cuando Viktor use su E para limpiar los súbditos, puedes usar E en diagonal sobre los minions frontales y forzar un all-in prolongado; evita quedarte parado dentro de su campo gravitatorio (W) saliendo de inmediato con un dash sobre otro súbdito o sobre el propio Viktor.',
      midLate: 'Una vez que Viktor evoluciona su E y consigue objetos de AP, limpia oleadas en un instante y escala como un monstruo en peleas de equipo. Tu trabajo es presionarlo en la calle lateral antes de que escale a 3 ítems, o buscar ángulos de flanco para llegar hasta él con R tras un levantamiento aliado. En escaramuzas, recuerda que tu Muro de Viento (W) bloquea el rayo de su E y los proyectiles de su Q, negándole gran parte de su poke.',
      tips: [
        'Tu Muro de Viento (W) detiene el láser de la E de Viktor en el punto de impacto del muro, además de bloquear el lanzamiento inicial de su Q (el autoataque potenciado NO se bloquea).',
        'No luches sobre su W (Campo Gravitatorio): usa tu E hacia atrás o lateralmente en menos de 1 segundo para no quedar aturdido.',
        'En nivel 1-2, evita intercambiar cuando Viktor tenga su escudo de Q cargado; espera 2.5 segundos a que caiga y ahí busca conectarle una Q.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Transferencia de Potencia', cd: '9s - 5s', note: 'Le da escudo y velocidad al evolucionar; el ataque potenciado atraviesa tu W.' },
      { key: 'W', name: 'Campo Gravitatorio', cd: '17s - 13s', note: 'Su única defensa contra tu avance; sal del área con un dash inmediato.' },
      { key: 'E', name: 'Rayo Hextech', cd: '12s - 8s', note: 'Proyectil bloqueable por tu W; si lo usa para farmear, tienes 10s para presionar.' },
      { key: 'R', name: 'Tormenta del Caos', cd: '120s - 80s', note: 'Interrumpe canalizaciones al instante; cuidado con el daño continuo en teamfights.' }
    ]
  },
  {
    enemyId: 'Vladimir',
    enemyName: 'Vladimir',
    lane: 'Mid / Top',
    difficulty: 2,
    summary: 'Domina los primeros niveles antes de que consiga Aceleración, bloquea su E con Muro de Viento (W) y fuerza su Charco (W) con EQ antes de gastar Q3.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3033, 3091, 3026]
    },
    explanation: {
      laning: 'Yasuo tiene una ventaja clara en early y mid game frente a Vladimir porque los enfriamientos del vampiro en niveles 1-5 son enormes y no tiene movilidad real fuera de su Charco de Sangre (W). Respeta únicamente cuando su barra roja esté llena (Q potenciada - Transfusión Carmesí): retrocede por 2.5 segundos para que la pierda en un súbdito y vuelve a presionar de inmediato con E-Q. Tu Muro de Viento (W) bloquea por completo todos los proyectiles de su E (Marea de Sangre), cortando la mitad de su burst y su limpieza. El secreto para matarlo es acercarte con EQ normal para provocar su Charco (28s de enfriamiento) y guardar tu Q3 para cuando vuelva a emerger.',
      midLate: 'En sidelane, Yasuo con Rey Arruinado + Llamado del Verdugo (para Recordatorio Letal) supera a Vladimir hasta muy avanzado el late game, siempre que no dejes que te kiteé con Fantasmal + Fase Veloz en campo abierto sin súbditos. En peleas de equipo, usa tu Muro de Viento frente a tus carries cuando Vladimir cargue su E para absorber toda su oleada de sangre y evita agruparte dentro de su R (Hemoplaga).',
      tips: [
        'Tu Muro de Viento (W) intercepta y destruye los proyectiles de la E (Marea de Sangre) de Vladimir; NO bloquea su Q ni su R.',
        'Nunca lances un Q3 a larga distancia mientras Vladimir tenga su Charco (W) disponible: usa E-Q a quemarropa para obligarlo a gastar esos 28s de enfriamiento.',
        'Compra Llamado del Verdugo tras tu primer ítem o botas para anular la enorme curación de su Q3 y su definitiva.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Transfusión', cd: '9s - 4.6s', note: 'En niveles 1-3 tarda 9s; castígalo fuerte en esa ventana y respeta solo la Q roja.' },
      { key: 'W', name: 'Estanque Sangriento', cd: '28s - 16s', note: 'Le cuesta 20% de su vida actual y tiene 28s de CD; tras forzarlo, all-in libre.' },
      { key: 'E', name: 'Marea de Sangre', cd: '13s - 5s', note: 'Proyectil totalmente bloqueable por tu W; reduce su velocidad mientras la carga.' },
      { key: 'R', name: 'Hemoplaga', cd: '120s', note: 'Aumenta el daño recibido un 10% y lo cura tras 4s; ten cuidado al divearlo.' }
    ]
  },
  {
    enemyId: 'Yone',
    enemyName: 'Yone',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'El duelo de hermanos se decide con la movilidad en oleada: castiga su E en cooldown, bloquea su Q3 con Muro de Viento (W) y esquiva su R con E.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3143, 6333, 3026]
    },
    explanation: {
      laning: 'Es uno de los duelos de habilidad más puros del juego. En niveles 1-2, Yasuo suele tener una ligera ventaja gracias al escudo pasivo y a que su E entre los súbditos le permite esquivar las Q de Yone y salir cuando Yone activa su escudo de W. A partir de nivel 3, jamás intercambies largo contra Yone mientras tenga su E (Desatar el Alma) activa en campo abierto; usa los súbditos para retroceder cuando salga en forma espiritual y vuelve a castigarlo durante los 22 segundos que su E queda en enfriamiento. Recuerda que tu Muro de Viento (W) bloquea por completo la onda de viento de la Q3 de Yone (aunque su cuerpo aún se desplace), impidiendo que te levante y habilite su R gratis.',
      midLate: 'En sidelane, Yone escala ligeramente más seguro por su capacidad de entrar y volver con E desde distancia, pero Yasuo gana el duelo directo si hay oleada de súbditos presente para esquivar su Q3 y su definitiva (Destino Sellado) con un simple dash de E lateral. En peleas de equipo, si Yone intenta ultear sobre tu equipo, guarda tu Q3 para castigarlo en su punto de aparición o sobre su cuerpo espiritual si regresa.',
      tips: [
        'Tu Muro de Viento (W) bloquea el proyectil del tornado de la Q3 de Yone; úsalo de reacción si ves que intenta hacer E-Q3 hacia ti.',
        'Cuando Yone active su E para pokearte, usa tu E sobre un súbdito hacia atrás y cuenta los 22 segundos siguientes: ahí no tiene escape ni daño extra.',
        'Coloca un Q3 o prepárate para hacer EQ justo sobre el punto de retorno de la E de Yone cuando esté por terminar el tiempo de su espíritu.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Acero Mortal', cd: '4s - 1.33s', note: 'La Q3 lanza un tornado bloqueable por tu W si te impacta a distancia.' },
      { key: 'W', name: 'Hendidura Espiritual', cd: '14s - 6s', note: 'Escudo rápido en trade; espera que caiga o esquívalo por detrás con tu E.' },
      { key: 'E', name: 'Desatar el Alma', cd: '22s - 10s', note: 'Enfriamiento enorme en early; si lo gasta y regresa, tienes dominio total de línea.' },
      { key: 'R', name: 'Destino Sellado', cd: '120s - 80s', note: 'Tiene un tiempo de casteo claro; usa tu E lateral sobre un súbdito para esquivarla.' }
    ]
  },
  {
    enemyId: 'Zed',
    enemyName: 'Zed',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Castígalo fuerte en niveles 1-2, bloquea su combo W-E-Q con Muro de Viento (W) y guarda tu E o Destello para esquivar sus shurikens cuando use R.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9111, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3026, 3143]
    },
    explanation: {
      laning: 'Yasuo tiene ventaja clara en los primeros dos niveles porque Zed necesita jugar a distancia con Q para no ser aplastado por tu daño sostenido con Compás Letal. Presiona la oleada desde nivel 1 y obliga a Zed a gastar Q en los súbditos; cuando consiga nivel 3, mantén Coraza Ósea activa para amortiguar su combo clásico W-E-Q y bloquea los dobles shurikens con tu Muro de Viento (W). En cuanto Zed gasta su sombra (W) para pokearte, tienes 20 segundos reales para forzar un all-in o zonearlo de la experiencia. A nivel 6, recuerda que Zed siempre aparece exactamente detrás de ti al salir de su R (Marca de la Muerte).',
      midLate: 'En sidelane, Yasuo con Baile de la Muerte / Arcoescudo Inmortal supera cómodamente a Zed en duelo 1v1 siempre que uses tu Muro de Viento para cortar sus tres shurikens tras su R y esquives su sombra con un dash sobre un súbdito. En peleas de equipo, coloca tu W frente a tus carries en cuanto Zed salte con su R para dejarlo sin daño de ejecución y castigarlo antes de que regrese a su sombra.',
      tips: [
        'Zed siempre reaparece directamente detrás de tu personaje al terminar la animación de su R: apunta tu Q3 hacia tu espalda al instante para levantarlo apenas salga.',
        'Guarda tu Muro de Viento (W) para el momento en que Zed tira sus Q después de su R o de su W-E; bloquear dos o tres shurikens anula casi todo el daño de su marca.',
        'Su sombra (W) tiene 20 segundos de enfriamiento en rangos bajos; castiga agresivamente cada vez que desaparezca.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Shuriken Navaja', cd: '6s', note: 'Proyectil totalmente bloqueable con tu W; si atraviesa súbditos pierde mucho daño.' },
      { key: 'W', name: 'Sombra Viviente', cd: '20s - 14s', note: 'Su único escape y herramienta de combo; ventana enorme de castigo cuando la gasta.' },
      { key: 'E', name: 'Cuchillada de Sombra', cd: '5s - 3s', note: 'Si acierta con la sombra te ralentiza y reduce el CD de su W si golpea campeones.' },
      { key: 'R', name: 'Marca de la Muerte', cd: '120s - 80s', note: 'Lanza Q3 detrás de ti y usa tu W para cortar las Q mientras dure la marca.' }
    ]
  }
];
