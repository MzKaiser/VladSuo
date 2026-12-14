window.VLADSUO_MATCHUPS = window.VLADSUO_MATCHUPS || {};
window.VLADSUO_MATCHUPS.vladimir = [
  {
    enemyId: 'Aatrox',
    enemyName: 'Aatrox',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Respetá el rango de su Q1 y Q2 en niveles tempranos; una vez que tenés Fase Veloz y Botas Jonias, kiteás su combo entero y lo superás en daño sostenido.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 4633, 3089],
      situational: [3165, 3157, 3137]
    },
    explanation: {
      laning: 'Aatrox domina del nivel 2 al 5 si te dejás golpear por el filo de Q1+E o si te encadena la W para asegurarse la Q3. Jugá con spacing constante en el borde de su Q1, farmeando con Q y autos mientras mantenés la oleada cerca de tu torre para evitar que te corra con su R. Cuando falle Q1 o gaste la E hacia atrás, caminá hacia adelante para meter Q potenciada y activar Fase Veloz antes de que su Q2 baje. A partir de nivel 7-9 con Botas Jonias y Códice/Impulso Cósmico, tu sustain y movilidad superan su capacidad de castigo.',
      midLate: 'En sidelane podés igualar su presión siempre que no entres en peleas cuerpo a cuerpo innecesarias sin Fase Veloz ni Ghost disponibles. En teamfights sos mucho más explosivo que él: flanqueá con Ghost + Flash para borrar a su backline antes de que Aatrox pueda resetear su R con kills. Si el equipo enemigo depende de su curación frontal, priorizá Orbe del Olvido tras tu segundo objeto.',
      tips: [
        'Guardá tu W (Charco de Sangre) específicamente para esquivar el dulce de su Q3 o el tirón de su W (Cadenas Infernales) cuando no llegues a salir caminando.',
        'Recordá que su R amplifica muchísimo su robo de vida; nunca all-inees sin Hemoplaga (R) arriba o sin cortacuras si estás parejo.',
        'Si Aatrox usa E para reposicionar Q1 y falla, tenés una ventana de ~8 segundos en early donde no tiene movilidad para perseguirte.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'La Espada Darkin', cd: '14s - 6s', note: 'El CD empieza recién tras el último cast o cuando expira la ventana; castigá cuando la deja terminar en Q1/Q2.' },
      { key: 'W', name: 'Cadenas Infernales', cd: '20s - 14s', note: 'Salí por el lateral más corto; si te pega Q1 encima, usá Fase Veloz o W para no volver al centro.' },
      { key: 'E', name: 'Impulso Umbrío', cd: '9s - 5s', note: 'Sin su E le cuesta muchísimo acertar los filos; ideal para tradear con Q potenciada cuando la gasta.' },
      { key: 'R', name: 'Destructor de Mundos', cd: '120s - 80s', note: 'Si la activa para forzar un all-in en línea larga, usá W + Fase Veloz para desconectar y dejar que expire.' }
    ]
  },
  {
    enemyId: 'Ahri',
    enemyName: 'Ahri',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Paráte detrás de los súbditos para negar su Encanto (E) y usá tu W para anular su combo de burst; escalás infinitamente mejor que ella.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8300,
      secondary: [8304, 8347],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3137],
      situational: [3152, 3157, 3102]
    },
    explanation: {
      laning: 'En niveles 1-5 Ahri intentará empujar la oleada con Q y buscar ángulos de E cuando te acerques a dar el último golpe. Mantené siempre un minion entre ambos y aprovechá cuando gaste Q en la wave para caminar hacia ella con Q potenciada, ya que su daño de vuelta es muy bajo sin la vuelta de la Q. A nivel 6 no te dejes baitear bajo su torre ni gastes W de forma ofensiva si no sabés dónde está el jungla, porque su R le permite reposicionar el Encanto. Con tu primer respaldo de Botas Jonias y Sello Oscuro ya sostenés todo su poke sin perder HP.',
      midLate: 'Ahri buscará picks en mid con R+E antes de objetivos mientras vos absorbés sidelanes o preparás flanqueos. Aunque tiene tres dashes, no puede matarte si tenés W disponible para esquivar su Encanto en el momento clave. En teamfights de 5v5 tu R+E+Q en área aporta mucho más daño y presencia que su kit orientado a un solo objetivo.',
      tips: [
        'Cuando Ahri tire su E (Encanto) a quemarropa después de dashear con R, usá W de inmediato: el proyectil desaparece por debajo tuyo y pierde el 100% de su setup.',
        'Podés cargar la E y soltarla justo antes de que se termine su primer dash de R para forzarla a gastar cargas defensivas.',
        'Si Ahri roamea sin haber terminado de empujar, castigá placas y denegá oleadas con E+Q: Vlad escala el doble con oro gratis.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Orbe del Engaño', cd: '7s', note: 'Ventana perfecta para adelantarte a tradear o zonear mientras limpia súbditos.' },
      { key: 'W', name: 'Fuego Zorruno', cd: '9s - 5s', note: 'Le da velocidad de movimiento corta; no gastes tu Q potenciada persiguiendo si acaba de activarla.' },
      { key: 'E', name: 'Encanto', cd: '12s', note: 'Su única herramienta de peel real; si la falla, podés correrla con Fase Veloz o Ghost.' },
      { key: 'R', name: 'Impulso Espiritual', cd: '130s - 80s', note: 'Sin R es un mago inmóvil muy vulnerable a tu flash+R+E+Q.' }
    ]
  },
  {
    enemyId: 'Akali',
    enemyName: 'Akali',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Castigá su nivel 1-2 con Q y autoataques, respetá el pico de nivel 6 cuando tenga R disponible y usá tu E en área para golpearla dentro de su Velo.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8237],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3157],
      situational: [4645, 3135, 3102]
    },
    explanation: {
      laning: 'En los primeros tres niveles sos el agresor: cada vez que Akali camine a farmear con Q o autoataque, metele Q + auto + Aery mientras cuidás no quedarte en el rango máximo de su Q. Nunca te pares en línea abierta sin súbditos frente a su E1, porque si te conecta el Shuriken te obliga a quemar W para evitar el daño masivo de E2. A nivel 6 su potencial de 100-0 sube muchísimo con R1+E1+Q+R2; mantené tu vida por encima del 75% y freezá cerca de tu torre para que no pueda perseguirte a lo largo de la línea.',
      midLate: 'En sidelane tenés que respetar su all-in si va por delante, ya que su W (Velo del Crepúsculo) corta tu Q si no podés targetearla. Sin embargo, tu E cargada y tu R no requieren objetivo, así que podés explotarle el combo encima incluso estando invisible. En teamfights, tu Hemoplaga aplicada antes de que entre al Velo sigue explotando después de 4 segundos y revela o remata su entrada.',
      tips: [
        'Guardá tu W para cancelar la vuelta de su E2 o el segundo dash de su R2 (que ejecuta por vida faltante).',
        'Si Akali tira W en medio de la pelea, cargá tu E al máximo y soltala dentro del humo junto con R: ambos pegan en área sin necesidad de visión.',
        'Llevá Ignite para cortar su curación oculta de runas/items y asegurar la kill cuando intente escapar con sus dashes.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Pleno de Cinco Puntas', cd: '1.5s (110-70 energía)', note: 'A nivel 1-4 se queda sin energía tras dos Q; ahí es cuando podés castigar con Q potenciada.' },
      { key: 'W', name: 'Velo del Crepúsculo', cd: '20s', note: 'Ventana enorme de 20s; cuando termina el humo queda totalmente expuesta a tu R+E+Q.' },
      { key: 'E', name: 'Maniobra de Shuriken', cd: '16s - 10s', note: 'Si la falla, pierde la mitad de su daño de all-in y su mejor herramienta para acercarse.' },
      { key: 'R', name: 'Ejecución Perfecta', cd: '120s - 60s', note: 'Tiene un pequeño delay de 2.5s entre R1 y R2; usá ese tiempo para curarte con Q potenciada o poolerar R2.' }
    ]
  },
  {
    enemyId: 'Anivia',
    enemyName: 'Anivia',
    lane: 'Mid',
    difficulty: 5,
    summary: 'El matchup más incómodo para Vladimir: evitá su Q y no quedes encerrado por su Muro sin W ni Flash; priorizá farmear y buscar impacto en peleas grupales.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8300,
      secondary: [8304, 8347],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3009,
      core: [3152, 4629, 3089],
      situational: [3135, 3157, 3102]
    },
    explanation: {
      laning: 'Anivia te supera en rango, te empuja desde nivel 6 de forma automática y su pasiva (Renacimiento) impide que la mates en un combo temprano. En niveles 1-5 tratá de mantener la oleada lo más estable posible sin comerte el combo Q+E, porque un solo stun te saca media barra y activa Electrocutar. A partir de nivel 6 va a tirar R debajo de vos y encerrarte con W (Cristalización) para forzarte la Q o el Flash. Tu objetivo en línea no es matarla 1v1, sino mantener 9-10 CS/min usando Escudo de Doran y Teleport para no perder oleadas bajo torre.',
      midLate: 'En mid game necesitás Cinturón Cohete Hextech o Flash + Ghost para saltar por encima de su Muro y su tormenta glacial hacia los carries enemigos. Anivia es muy lenta para rotar si lográs empujar una wave antes de un objetivo, así que evitá pelear en pasillos estrechos de la jungla donde su R ocupa todo el corredor. Si lográs flanquear por detrás del frente de batalla, podés explotar su equipo antes de que su daño sostenido te baje.',
      tips: [
        'Tu W (Charco de Sangre) NO atraviesa el Muro de Anivia (W); solo te sirve para esquivar su Q o salir rápido de su R reduciendo el slow.',
        'Llevá Botas de Rapidez (Swifties) o Cinturón Cohete: reducir la ralentización de su R evita que te alcance fácilmente con la Q.',
        'No gastes R+Flash sobre ella si tiene pasiva disponible y no hay aliados cerca para matar el huevo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Destello Helado', cd: '12s - 8s', note: 'Es una habilidad lenta; mientras está en cooldown podés caminar adelante a limpiar súbditos con E.' },
      { key: 'W', name: 'Cristalización', cd: '17s', note: 'Si la usa ofensivamente y falla el encierro, tenés ventana libre para moverte o usar Cinturón Cohete.' },
      { key: 'E', name: 'Congelación', cd: '4s', note: 'Solo hace daño crítico si estás helado por Q o R; salí del círculo de R antes de que llegue el proyectil.' },
      { key: 'R', name: 'Tormenta Glacial', cd: '4s - 2s', note: 'Si cancelás su R con algún CC aliado (o te alejás del rango), pierde todo el control de zona.' }
    ]
  },
  {
    enemyId: 'AurelionSol',
    enemyName: 'Aurelion Sol',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Castigá su debilidad extrema en niveles 1-5 antes de que acumule Polvo Estelar; parate a un lado de la wave para que no farmee y te pegue E+Q a la vez.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8300,
      secondary: [8304, 8347],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3137],
      situational: [3152, 4645, 3157]
    },
    explanation: {
      laning: 'Aurelion Sol quiere congelar o limpiar rápido con E + Q para acumular cargas sin interactuar contigo. En niveles 1-4 sos mucho más fuerte en trades cortos: si canaliza su Q hacia vos, queda prácticamente inmóvil y le podés meter Q potenciada + E sin que pueda esquivar. Mantenete fuera del ángulo donde los minions están dentro de su E para obligarlo a elegir entre farmear o desgastarte. A partir de nivel 6 cuidado con su W+R cuando te pusheás demasiado sin visión del jungla.',
      midLate: 'Es una carrera de escalado: ambos son monstruos de teamfight en late game, aunque vos tenés mejor acceso a la backline con Ghost+Flash. En mid game aprovechá que Aurelion necesita canalizar la Q quieto (o volar en línea recta con W) para colarle R+E+Q de forma garantizada. Evitá pelear en dragones o barones cuando ya tenga la R mejorada (Los Cielos Caen) sin tener Flash o W listos.',
      tips: [
        'Usá tu W para esquivar el impacto central de su R (Estrella Fugaz / Los Cielos Caen) y cortarle todo el setup de pelea.',
        'Cuando Aurelion vuele con W hacia adelante para perseguirte, tirale E cargada + Q potenciada mientras se mueve en trayectoria predecible.',
        'Comprá Sello Oscuro temprano: es un matchup donde raramente morís en 1v1 y acumulás cargas rápido en escaramuzas.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Aliento de Luz', cd: '3s (si se interrumpe)', note: 'Cada segundo que la canaliza sin moverse es un regalo para cargarle E y Q en la cara.' },
      { key: 'W', name: 'Vuelo Astral', cd: '22s - 14s', note: 'Sin W no tiene escapatoria; es el momento de activar Ghost y correrlo en línea larga.' },
      { key: 'E', name: 'Singularidad', cd: '12s', note: 'Una vez la tira sobre los súbditos, durante 12s no puede frenar tu avance.' },
      { key: 'R', name: 'Estrella Fugaz', cd: '120s - 100s', note: 'El área de la versión mejorada es gigante; guardá W o Flash exclusivamente para no comerte el stun.' }
    ]
  },
  {
    enemyId: 'Azir',
    enemyName: 'Azir',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Sobreviví al desgaste constante de sus soldados en early con Segundo Aire y buscá trades con Fase Veloz cuando gaste la Q para reposicionar.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8444, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3158,
      core: [3152, 4629, 3089],
      situational: [3135, 3157, 4645]
    },
    explanation: {
      laning: 'Azir te outrangea con W+Q desde nivel 2 y te castiga cada vez que caminás hacia los súbditos magos. Jugá respetando la distancia de sus soldados y aprovechá la curación de Segundo Aire + Escudo de Doran + tu Q para mantenerte sano. Tu única ventana real de intercambio en línea es inmediatamente después de que Azir use Q para mover los soldados: salís del área nueva y avanzás por el ángulo contrario. A nivel 6 cuidado con quedar cerca de su torre, porque un Shurima Shuffle (W+E+Q+R) te tira bajo torreta si no reaccionás con W.',
      midLate: 'En sidelane Azir limpia rápido y tiene escape, por lo que tu mejor valor está en llegar primero a los flancos de teamfight con Cinturón Cohete o Ghost. Aunque su DPS sostenido es altísimo en peleas largas, un combo completo de Vladimir con R+E+Q+Flash lo obliga a gastar R defensiva o lo borra antes de que pueda reposicionar soldados. Nunca persigas a un Azir en línea recta sobre sus propios soldados si ya te quemaste Fase Veloz.',
      tips: [
        'Podés poolerar (W) su R (Falange Imperial) justo cuando termina su dash hacia vos para que el muro no te empuje.',
        'Cinturón Cohete Hextech es clave en este matchup para cerrar el gap después de que gaste su Q y no depender solo del Flash.',
        'Evitá caminar hacia su torre cuando tenga los dos hechizos de movilidad (W+E) arriba y tu W esté en cooldown.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Conquista de las Arenas', cd: '14s - 6s', note: 'En niveles tempranos tiene 14s de CD; una vez la gasta, sus soldados quedan clavados y podés farmear o tradear.' },
      { key: 'W', name: '¡Levántense!', cd: '10s - 6s (recarga)', note: 'Si solo tiene un soldado en el mapa, su DPS y su capacidad de shuffle disminuyen bastante.' },
      { key: 'E', name: 'Arenas Movedizas', cd: '22s - 14s', note: 'Si la usa agresivamente o para escapar, queda sin escudo ni movilidad por más de 16 segundos.' },
      { key: 'R', name: 'Falange Imperial', cd: '120s - 90s', note: 'Si te intenta hacer Insec, presioná W ni bien lo veas volar hacia vos.' }
    ]
  },
  {
    enemyId: 'Cassiopeia',
    enemyName: 'Cassiopeia',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'No podés darle trades extendidos bajo ningún concepto: esquivá su Q a toda costa, respetá su W (Miasma) que bloquea tu Flash/Cinturón y jugá solo por ventanas cortas.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8444, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3009,
      core: [4629, 3089, 3137],
      situational: [3157, 3102, 3165]
    },
    explanation: {
      laning: 'Cassiopeia es uno de los duelos más duros en línea porque cada Q que te conecta le permite correrte con velocidad extra y spamear E mientras vos no tenés movilidad temprana. Jugá pegado a tu torre en niveles 2-5, baiteando su Q con amagues hacia adelante y hacia atrás antes de last-hitear. Si te pega una Q, retrocedé de inmediato activando Fase Veloz (Q+E+auto) para que no te persiga hasta morir. A nivel 6 cuidado al girar la cámara: cuando te veas obligado a darle la cara para tirar Q, podés quedar petrificado si no anticipás la animación de su R.',
      midLate: 'En 1v1 en sidelane te sigue ganando en peleas largas si no la one-shoteás en un combo, sobre todo si te tira Miasma debajo y no podés flashear. Tu plan de victoria en mid-late es jugar alrededor de tu Flash + R + E cargada para explotarla antes de que su DPS sostenido y su curación entren en ritmo. Comprar Orbe del Olvido / Morellonomicón o Velo de la Banshee ayuda muchísimo según cómo vaya la partida.',
      tips: [
        'Miasma (W) aplica Anclado: si estás parado encima, NO podés usar Flash ni Cinturón Cohete; caminá afuera primero o usá tu W para salir más rápido.',
        'Cuando vayas a tirar Q potenciada en mid-late, girá tu campeón hacia atrás justo en el instante que creés que va a castear R (Mirada Petrificante) para evitar el stun.',
        'En early tiene problemas graves de maná si spamea E sin Tear completo; obligala a gastar maná esquivando su Q.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Explosión Nociva', cd: '3.5s', note: 'Aunque el CD es bajo, si la esquivás su E hace muchísimo menos daño y no gana velocidad.' },
      { key: 'W', name: 'Miasma', cd: '24s - 18s', note: 'Cooldown muy largo; si la gasta para limpiar o zonear, tenés 20s para buscar engage con Flash.' },
      { key: 'E', name: 'Colmillo Doble', cd: '0.75s', note: 'Solo es letal mientras estés envenenado por Q o W.' },
      { key: 'R', name: 'Mirada Petrificante', cd: '120s - 80s', note: 'Animación con ligero sonido y giro: podés evitar el stun mirando para otro lado o usando W justo antes.' }
    ]
  },
  {
    enemyId: 'Darius',
    enemyName: 'Darius',
    lane: 'Top',
    difficulty: 4,
    summary: 'Nunca dejes que te enganche con E cuando estás fuera de rango de torre; usá Fase Veloz y Botas de Rapidez para anular su Ghost y castigarlo cuando falle la Q.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3009,
      core: [4629, 3089, 3137],
      situational: [4633, 3157, 3165]
    },
    explanation: {
      laning: 'En Top contra Darius, un solo error de posicionamiento con tu oleada empujada significa que activa Ghost, te jala con E y te mata con 5 marcas de Hemorragia. Dejá que el primer rebote vaya hacia tu torre y mantené el freeze frente a ella sin darle ángulo de E (535 de rango, casi igual al de tu Q). Tu regla de oro es guardar Fase Veloz y W estrictamente como herramientas defensivas cuando Darius intente engancharte. Si lográs pokearlo con Q sin que te devuelva la E, a partir de nivel 7-9 con Botas de Rapidez e Impulso Cósmico lo kiteás sin parar.',
      midLate: 'En sidelane podés contestarle la wave limpia siempre que tengas Ghost o Fase Veloz para no quedar atrapado en una pelea de cinco stacks. En teamfights de 5v5 Vladimir aporta mucho más impacto explosivo y es casi imposible para Darius alcanzar la backline si lo ralentizás con tu E cargada y tu W. Evitá acercarte con poca vida para no regalarle un reset gratuito de Guillotina Noxiana.',
      tips: [
        'Si Darius te agarra con E y tira Q o W, respondé al instante con Q+E+auto para activar Fase Veloz y salir volando del slow de su W.',
        'Tu W (Charco de Sangre) evita el daño y las marcas de su Q si entrás en el charco antes de que gire el hacha, y también puede cancelar la animación de su R (aunque no le pone la R en CD completo si no impacta).',
        'Llevar Ghost propio es obligatorio para igualar su Ghost en Top.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Diezmar', cd: '9s - 5s', note: 'Si la falla o la gasta en los súbditos, podés meterle Q potenciada gratis.' },
      { key: 'W', name: 'Golpe Incapacitante', cd: '5s', note: 'Aplica un slow brutal del 90% por 1s; necesitás Fase Veloz o W para que no te conecte 5 stacks.' },
      { key: 'E', name: 'Atrapar', cd: '24s - 14s', note: 'Ventana crítica de 24s en early: si la falla, podés zonearlo completamente de la experiencia durante toda esa ventana.' },
      { key: 'R', name: 'Guillotina Noxiana', cd: '120s - 80s', note: 'El daño verdadero escala con tus marcas de sangrado; nunca pelees con 4-5 stacks.' }
    ]
  },
  {
    enemyId: 'Diana',
    enemyName: 'Diana',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Esquivá su Q hacia la derecha (en sentido antihorario) para negar su reset de E y guardá tu W para anular por completo el impacto de su definitiva.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3157],
      situational: [3137, 4633, 3102]
    },
    explanation: {
      laning: 'Diana busca pokear con Q curva y all-inear en nivel 3 o nivel 6 apenas te conecte la marca de Luz Lunar. Como la trayectoria de su Q siempre curva desde su derecha hacia tu izquierda, caminar hacia adelante y a tu izquierda (o hacia su lado izquierdo) te ayuda a esquivarla con facilidad. Si intenta saltar sobre vos con E sin haberte pegado la Q, pierde el reset y queda totalmente vendida a tu Q+E+Fase Veloz en la retirada. Con un par de backeos tenés suficiente sustain para anular su poke y castigarla en cada minion que toque.',
      midLate: 'En escaramuzas y peleas por objetivos, Diana va a intentar flanquear con E+R sobre todo tu equipo. Si estás atento a su entrada y usás W justo antes de que caiga la explosión de su R (Atracción Lunar), negás todo su daño y además la dejás expuesta a tu contraataque con Hemoplaga. En sidelane la superás claramente desde 2 objetos gracias a tu curación y bajo cooldown de Q.',
      tips: [
        'El daño grande de Diana R tarda ~1 segundo en explotar tras el tirón: podés tirar tu W justo después de que te jale para evitar todo el burst.',
        'Cuando active su W (Cascada Pálida) para tradear, no gastes tu Q potenciada contra el escudo si podés esperar 2 segundos o pegarle primero con un auto.',
        'Si Diana gasta Q en los minions magos, tenés vía libre para presionarla afuera del rango de experiencia.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Golpe Creciente', cd: '8s - 6s', note: 'Sin Q no tiene reset de E; si la falla, castigá agresivamente.' },
      { key: 'W', name: 'Cascada Pálida', cd: '15s - 11s', note: 'Su único recurso defensivo en trades; una vez expiran las esferas es muy blanda.' },
      { key: 'E', name: 'Torrente Lunar', cd: '22s - 14s', note: 'Si salta sin marca de Luz Lunar, queda sin movilidad por 22 segundos en early.' },
      { key: 'R', name: 'Atracción Lunar', cd: '100s - 80s', note: 'Predecible al 100%; tu W la deja completamente anulada en 1v1 y teamfights.' }
    ]
  },
  {
    enemyId: 'Ekko',
    enemyName: 'Ekko',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Castigá cada vez que intente limpiar con Q, no te comas su combo E+Q de tres cargas gratis y negá el burst de su W o R con tu Charco.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3157],
      situational: [4645, 3135, 3102]
    },
    explanation: {
      laning: 'En niveles 1-5 Ekko depende de limpiar la oleada con dos Q o de buscar un trade rápido de E+Q+auto para activar su pasiva y correr. Si caminás agresivo con Aery y Q cada vez que se acerque al melee de los súbditos, lo obligás a farmear desde lejos con Q y a quedarse sin maná rápido. Prestá mucha atención cuando Ekko desaparezca en la niebla de guerra o tire W fuera de visión: si escuchás el sonido de Convergencia Paralela, alejate del punto de entrada o tené lista la W. Con tu primer respaldo sostenés todo su poke y dominás el ritmo de la línea.',
      midLate: 'En sidelane tenés que tener cuidado de no sobreextenderte si tiene Lich Bane y puede explotarte con E+Q+pasiva, aunque con 2-3 items le aguantás y le devolvés el daño fácil. En teamfights Ekko intentará flanquear a tus carries y usar R como botón de pánico; guardá tu Q potenciada y R para forzarlo a ultear antes de tiempo y luego perseguilo con Ghost. Si se tira encima de tu equipo con W, tu W evita tanto el stun como el daño de su definitiva.',
      tips: [
        'Nunca camines en línea recta hacia atrás cuando tira Q: la vuelta de la Q de Ekko duele mucho más que la ida.',
        'Si te marca con dos cargas de su pasiva, no dejes que conecte la tercera; usá W si estás bajo de vida o pegale Q+E antes para ganar el intercambio.',
        'Vigilá siempre dónde está su fantasma (clon de R) en las peleas grupales para no quedarte parado encima cuando la active.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Engranaje Temporal', cd: '9s - 7s', note: 'Cuando la tira sobre los súbditos, podés adelantarte a meterle Q+auto mientras retrocede.' },
      { key: 'W', name: 'Convergencia Paralela', cd: '22s - 14s', note: 'Tarda 3 segundos en activarse; si no logra entrar en el círculo, pierde el escudo gigante.' },
      { key: 'E', name: 'Salto de Fase', cd: '9s - 7s', note: 'Si la usa para esquivar algo o limpiar, tenés ~8s donde no puede acercarse.' },
      { key: 'R', name: 'Cronorruptura', cd: '110s - 50s', note: 'A nivel 16 tiene un CD bajísimo; buscá burstearlo cuando tenga algún CC aliado encima para que no alcance a activarla.' }
    ]
  },
  {
    enemyId: 'Fizz',
    enemyName: 'Fizz',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Abusá de él del nivel 1 al 2 antes de que tenga su E, freezá la wave cerca de tu torre en nivel 3-6 y reservá siempre tu W para esquivar el impacto de su Tiburón o su E.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8237],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3157, 3089],
      situational: [3102, 4645, 3137]
    },
    explanation: {
      laning: 'A nivel 1 y 2 Fizz no puede farmear sin perder la mitad de la barra contra tus autos y Q con Aery; castigalo sin piedad y dejá que la tercera oleada rebote hacia tu lado. A partir de nivel 3 su combo Q+auto+W+E hacia atrás te fuerza Coraza Ósea, así que nunca persigas si ya gastó su salto y mantené el wave management cerca de tu torre. En nivel 6 si te pega una R de rango medio/largo y tenés W disponible, podés poolerar justo antes de que salga el tiburón para evitar el 100% del daño y el knock-up.',
      midLate: 'En sidelane Fizz buscará cazarte en rotaciones sin visión usando R desde la niebla de guerra; llevá Lente Revelador y considerá Zhonya o Banshee según el resto de su equipo. En teamfights de 5v5 tu impacto es muy superior: si Fizz gasta su E (Juguetón/Gamberro) para entrar a tu backline, ya no tiene cómo salir de tu Hemoplaga + E cargada + Q potenciada.',
      tips: [
        'Si el pez de la R de Fizz ya se te pegó encima, NO tires W inmediatamente: esperá ~1.5 segundos hasta justo antes de que muerda el tiburón para evitar el daño y el levantamiento.',
        'Si Fizz usa E para caer encima tuyo, podés tirar W abajo tuyo para esquivar la caída de su E y salir ralentizándolo al mismo tiempo.',
        'No desperdicies tu Q potenciada justo antes de que tenga E arriba, porque la esquiva con facilidad.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Golpe de Erizo de Mar', cd: '8s - 6s', note: 'Siempre lo deja detrás tuyo; apuntá tu E cargada sin miedo porque pega en área alrededor.' },
      { key: 'W', name: 'Tridente Piedramar', cd: '7s - 5s', note: 'Se resetea si mata un minion; en trades cortos le da su proc de Electrocutar.' },
      { key: 'E', name: 'Juguetón / Gamberro', cd: '16s - 10s', note: 'Su única defensa y su mayor fuente de burst/waveclear; si la gasta en la wave, castigalo 12 segundos seguidos.' },
      { key: 'R', name: 'Carnaza para Tiburones', cd: '100s - 70s', note: 'Tu W anula la mordida por completo si la timeás justo antes del impacto.' }
    ]
  },
  {
    enemyId: 'Galio',
    enemyName: 'Galio',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Es casi imposible matarlo en línea por su escudo mágico y resistencia natural; convertí la línea en una granja perfecta de farm y superalo en daño sostenido en teamfights.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8300,
      secondary: [8304, 8347],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3135],
      situational: [6653, 4633, 3157]
    },
    explanation: {
      laning: 'Galio tiene escudo mágico pasivo en su W, empuje constante con Q + pasiva y muchísimo CC para habilitar ganks de su jungla. En niveles 1-5 tratá de mantener su escudo mágico abajo con autoataques y Q cuando se acerque a los súbditos, pero sin pushear de más porque un flash+E+W con su jungla te mata. Aceptá que no vas a poder hacerle solo-kill salvo un error grosero suyo; priorizá farmear perfecto, pingeá sus roams con R desde nivel 6 y castigá placas cada vez que salte a otra línea.',
      midLate: 'En mid-late Galio suele armarse resistencia mágica temprana (Botas de Mercurio / Hollow Radiance / Máscara Abisal), así que vas a necesitar Báculo del Vacío o Tormento de Liandry como 3er/4to ítem para derretirlo. En teamfights evitá gastar tu combo completo sobre él: usá Ghost + Flash para rodear su frente y pegar R+E+Q sobre sus carries mientras Galio gasta sus cooldowns intentando peeling.',
      tips: [
        'Usá tu W para esquivar su E (Puño de Justicia) cuando te intente engachar desde la línea o para salir de la carga de su W (Escudo de Durand).',
        'Cuando Galio use R para asistir a un compañero en río o botlane, pusheá de inmediato la wave y sacá placas o un reset gratis; nunca intentes seguirlo a pie tarde.',
        'Rompele el escudo pasivo de su W con un autoataque antes de soltar tu Q potenciada o E cargada.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Vientos de Guerra', cd: '11s - 7s', note: 'Salí lateralmente del tornado; si la gasta para limpiar, tenés ventana para farmear sin presión.' },
      { key: 'W', name: 'Escudo de Durand', cd: '18s - 14s', note: 'Mientras canaliza reduce muchísimo el daño mágico que recibe; guardá tus cooldowns hasta que termine.' },
      { key: 'E', name: 'Puño de Justicia', cd: '11s - 7s', note: 'Da un pequeño paso hacia atrás antes de salir disparado; esa animación te avisa para tirar W.' },
      { key: 'R', name: 'Entrada Heroica', cd: '180s - 140s', note: 'CD altísimo; comunicá a tu bot y top apenas llegue a nivel 6.' }
    ]
  },
  {
    enemyId: 'Hwei',
    enemyName: 'Hwei',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Respetá su rango enorme de QQ/QE/EE y jugá alrededor de sus cooldowns altos en early; si esquivás su E (el miedo/root), podés correrlo con Fase Veloz y Ghost.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8444, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3158,
      core: [3152, 4629, 3089],
      situational: [3137, 3157, 3102]
    },
    explanation: {
      laning: 'Hwei castiga muchísimo en niveles 1-5 si te parás dentro de los súbditos, ya que conecta EE+QQ o QE para activar su pasiva y bajarte media barra. Mantenete fuera de la ola de minions para que no pueda pushear y pokearte con la misma habilidad, y movete en diagonal para esquivar el proyectil de su QQ. Tu gran ventana de agresión ocurre apenas Hwei gasta su libro de E (especialmente EQ o EE): durante unos 12 segundos no tiene ningún CC para frenarte si avanzás con Q potenciada. Con Segundo Aire + Botas Jonias aguantás su desgaste hasta llegar a Cinturón Cohete.',
      midLate: 'Aunque Hwei tiene muchísimo control de zona en asedios, es completamente inmóvil y muy frágil si lográs cerrar la distancia. Flanqueá en peleas de objetivo usando Ghost + Cinturón Cohete + Flash: si usás W para esquivar su EQ (el miedo en línea recta) o el impacto final de su R, lo explotás de una sola rotación. Nunca pelees en corredores estrechos donde su QE + R cubren todo el camino.',
      tips: [
        'Fijate qué color tiene su pincel: cuando brilla en violeta/oscuro preparó su E (CC); en ese instante amagá un paso adelante y retrocedé para baitear su EQ o EE.',
        'Tu W esquiva perfectamente su EQ y evita que te cierre con el pull de EE; es la clave para entrarle en 1v1.',
        'Con Cinturón Cohete Hextech podés activar el dash justo cuando gasta QE en la oleada y forzar su Flash.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sujeto: Desastre (QQ/QW/QE)', cd: '10s - 6s', note: 'Comparte CD entre sus tres formas de daño; si tira QE en la wave, no tiene QQ para tradear.' },
      { key: 'W', name: 'Sujeto: Serenidad (WQ/WW/WE)', cd: '18s - 14s', note: 'WQ le da velocidad de escape y WW un escudo; sin W es mucho más lento y vulnerable.' },
      { key: 'E', name: 'Sujeto: Tormento (EQ/EW/EE)', cd: '13s - 11s', note: 'Es su única herramienta de peel; cuando la falla o la gasta en la wave, corrés hacia él sin miedo.' },
      { key: 'R', name: 'Desesperación Espiral', cd: '140s - 90s', note: 'El proyectil inicial es fino; si te impacta, el slow va creciendo hasta explotar, así que usá W para esquivar el tiro inicial.' }
    ]
  },
  {
    enemyId: 'Irelia',
    enemyName: 'Irelia',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'Respetá su pasiva de 4 cargas y sus resets en súbditos con poca vida; congelá cerca de tu torre y usá tu W para esquivar su E (Dúo Impecable) o su definitiva.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3047,
      core: [4629, 3157, 3089],
      situational: [3165, 3137, 4633]
    },
    explanation: {
      laning: 'Irelia puede matarte desde nivel 1-2 si tiene 4 cargas de pasiva y un minion aliado tuyo está bajo de vida para saltar sobre vos con Q. Nunca te acerques a la oleada cuando veas súbditos aliados por morir mientras Irelia tenga su E disponible, porque su patrón clásico es Q a minion + E1 oculto + Q sobre vos + E2. La forma de ganar este matchup es mantener el wave frente a tu torre, pokeando solo cuando su pasiva se haya reiniciado, y comprar Botas Blindadas o Brazalete del Buscador temprano si vas presionado. Con Coraza Ósea + W podés sobrevivir a su all-in en nivel 6 siempre que no estés demasiado adelantado.',
      midLate: 'En sidelane Irelia sigue siendo muy peligrosa con Hoja del Rey Arruinado si no tenés Zhonya ni tus hechizos arriba, así que priorizá limpiar rápido y rotar a las peleas grupales. En teamfights de 5v5 sos bastante mejor si lográs aplicar R+E+Q a varios objetivos antes de que ella pueda resetear sobre tus carries. Usá tu W cuando su R intente encerrarte para evitar la marca de Embate de Cuchillas.',
      tips: [
        'Cuando veas que Irelia coloca su primera hoja de E (E1) en el suelo, prepará el dedo en la W para esquivar el E2 y negarle el reset gratis de Q.',
        'Si Irelia salta con Q sobre vos y la matan en tu torre o falló la E, su Q entra en cooldown completo y podés correrla.',
        'Botas Blindadas (Steelcaps) reducen muchísimo el daño de su Q (aplica efectos de impacto) y sus autoataques con pasiva.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Embate de Cuchillas', cd: '11s - 7s (0s en reset)', note: 'Si la usa sobre vos sin marca previa de E o R, queda sin movilidad ni gap closer.' },
      { key: 'W', name: 'Danza de Desafío', cd: '20s - 12s', note: 'Reduce daño físico y mágico mientras canaliza; no tires Q potenciada hasta que suelte la postura.' },
      { key: 'E', name: 'Dúo Impecable', cd: '16s - 12s', note: 'Su llave para todo all-in; cuando la falla, tenés 14 segundos de tranquilidad en línea.' },
      { key: 'R', name: 'Filo de la Vanguardia', cd: '125s - 85s', note: 'Si atravesás las espadas del perímetro te ralentiza un 90% y desarma parcialmente; evitá cruzar el muro.' }
    ]
  },
  {
    enemyId: 'Jax',
    enemyName: 'Jax',
    lane: 'Top',
    difficulty: 3,
    summary: 'Guardá tu Fase Veloz y tu W estrictamente para responder cuando salte con Q+E; una vez que falla el Contraataque, lo castigás sin descanso en el repliegue.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3157],
      situational: [4633, 3137, 3152]
    },
    explanation: {
      laning: 'Jax buscará saltar encima tuyo desde nivel 1-3 con Q+E para forzar un trade largo donde sus autoataques y Conquistador/Compás Letal te destrozan. Tu regla inquebrantable es mantener tu W arriba cada vez que su Q esté disponible, o responder con Q+E instantáneo para activar Fase Veloz y salir del radio del stun de su E sin gastar el Charco. Cuando Jax falla su Contraataque (E), queda completamente indefenso durante más de 12 segundos y ahí es donde lo castigás con Q potenciada y autoataques. Con Botas Jonias e Impulso Cósmico empezás a kitearlo con mucha comodidad.',
      midLate: 'En sidelane Jax escala fortísimo en 1v1 con Fuerza de la Trinidad/Cielo Agrietado, por lo que no debés quedarte a intercambiar golpes cuerpo a cuerpo si tiene E y R activas. Empujá las olas rápido con E+Q y buscá flanqueos 5v4 o 5v5 donde tu R+E en área vale mucho más que su presión dividida. Si intenta saltar sobre tus carries en teamfight, ralentizalo con tu E cargada mientras te curás con Q.',
      tips: [
        'Si Jax activa E (Contraataque) y te salta con Q, podés activar W (Charco) justo antes del segundo de expiración para esquivar el stun y ralentizarlo mientras corrés.',
        'Recordá que el Contraataque de Jax NO bloquea ni tu Q ni tu E (solo bloquea autoataques y reduce un 25% el daño de área como tu E), así que igual podés tirarle Q+E antes de alejarte.',
        'Si Jax gasta Q en un súbdito para acercarse a farmear, castigalo de inmediato.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Golpe en Salto', cd: '8s - 6s', note: 'Tiene exactamente 700 de rango; mantené esa distancia cuando tu W esté en CD.' },
      { key: 'W', name: 'Potenciación', cd: '7s - 3s', note: 'Aumenta su rango de golpe +50 y pega daño mágico; respetá su tercer golpe de R + W.' },
      { key: 'E', name: 'Contraataque', cd: '15s - 9s', note: 'Su cooldown más importante; sin E no puede ganar ningún trade si lo kiteás.' },
      { key: 'R', name: 'Gran Maestro de Armas', cd: '100s - 80s', note: 'Le otorga muchísima armadura y resistencia mágica extra; desconectá con Fase Veloz/W hasta que termine.' }
    ]
  },
  {
    enemyId: 'Kassadin',
    enemyName: 'Kassadin',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Castigá durísimo su nivel 1-5 con Aery, autoataques y control de wave; si no le sacás ventaja antes de nivel 11, su movilidad con R y su reducción mágica te complican muchísimo.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8237],
      secondaryTree: 8000,
      secondary: [9111, 8299],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3020,
      core: [4629, 3089, 3135],
      situational: [4645, 3157, 3041]
    },
    explanation: {
      laning: 'Kassadin es extremadamente débil del nivel 1 al 5, aunque su pasiva reduce el daño mágico en un 10% y su Q le da un escudo mágico corto. Por eso en los primeros niveles tenés que abusar de tus autoataques constantes con Aery, freezeando la tercera y cuarta wave para forzarlo a perder oro y experiencia. A partir de nivel 6 puede saltar hacia atrás o hacia los costados con R para esquivar tu E cargada y pokear con R+E+Q. Jugá agresivo con Ignite para intentar matarlo antes de que complete Vara de las Edades o Serafín.',
      midLate: 'Una vez que Kassadin llega a nivel 11 y sobre todo nivel 16, su Riftwalk cada 1-2 segundos hace imposible que lo caces en sidelane y además puede saltar fuera de tu R antes de que explote. Tu condición de victoria es acelerar la partida en mid game con Botas de Hechicero + Sombrero + Báculo del Vacío y ganar teamfights de 5v5 alrededor de objetivos donde vos golpeás a todo su equipo al mismo tiempo.',
      tips: [
        'Meté un autoataque antes de tu Q cuando Kassadin tenga la Q disponible para romperle el escudo mágico con daño físico.',
        'Cargá tu E y guardate el Flash: si salta hacia adelante con R sobre tus carries en teamfight, ya no tiene R por 2-4 segundos para escapar de tu combo.',
        'Armá penetración mágica temprana (Botas de Hechicero y Báculo del Vacío) porque su pasiva + Malignidad/Vara te frenan si vas solo por CDR.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Esfera Nula', cd: '10s - 8s', note: 'El escudo mágico dura 1.5s; esperá a que expire antes de soltar tu Q potenciada.' },
      { key: 'W', name: 'Cuchilla Infernal', cd: '7s', note: 'Le devuelve muchísimo maná contra campeones; no le regales golpes cuerpo a cuerpo gratis.' },
      { key: 'E', name: 'Pulso de Fuerza', cd: '21s - 13s', note: 'Se reduce con cada habilidad casteada cerca; cuidado porque tus propias Q/E le cargan el pulso.' },
      { key: 'R', name: 'Riftwalk', cd: '5s - 2s', note: 'Vigila su coste de maná acumulado (hasta 640); si llega a 3-4 stacks en mid game suele quedarse seco si no tiene Azul.' }
    ]
  },
  {
    enemyId: 'Katarina',
    enemyName: 'Katarina',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Castigá su nivel 1-2 con autoataques y Q, nunca te pares encima de sus dagas en el piso y reservá tu W para salir de su R sin recibir daño.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8237],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3157],
      situational: [4645, 3137, 3041]
    },
    explanation: {
      laning: 'Katarina no puede acercarse a farmear en los primeros niveles sin comer una lluvia de Q y autoataques con Aery. Cuando tire su Q sobre un minion, fijate dónde cae la daga (siempre detrás del primer objetivo) y parate por delante o al costado para negarle el salto de E+W. Si intenta all-inear en nivel 3 o nivel 6, vos aguantás su burst con Coraza Ósea y W mientras le devolvés Q+E+Ignite, ganando el intercambio en prácticamente cualquier estado de vida parecido. Lo único que tenés que evitar es perder el control del mapa y dejarla juntar kills fáciles en botlane.',
      midLate: 'Aunque en línea la dominás, Katarina puede volver a la partida con un doble kill en río o botlane. Avisá con pings apenas desaparezca de mid y empujá la oleada rápido para tirarle la torre si roamea mal. En teamfights de 5v5 mantené la mira en ella: si salta al medio de tu equipo con R, tu Hemoplaga + E cargada la obligan a cancelar o morir en segundos.',
      tips: [
        'Cuando tire su W en medio de una pelea, alejate del círculo de la daga antes de que caiga (tarda 1.25s) o tirá W para evitar el daño.',
        'Su R aplica heridas graves (40% de reducción de curación); usá tu Q potenciada ANTES de que empiece a girar o salí del rango con tu W.',
        'Cuidá no usar tu E al aire cuando todavía tiene E (Shunpo) disponible para saltar detrás tuyo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Hoja Rebotante', cd: '11s - 7s', note: 'Sin Q no puede pokear ni poner dagas a distancia.' },
      { key: 'W', name: 'Preparación', cd: '15s - 11s', note: 'Si la usa para correr o tradear y no recoge la daga, pierde casi todo su reset.' },
      { key: 'E', name: 'Shunpo', cd: '14s - 8s (reset con dagas)', note: 'A nivel 1-5 le queda un pequeño CD de ~3s incluso recogiendo la daga; castigala en esa ventana.' },
      { key: 'R', name: 'Loto Mortal', cd: '90s - 45s', note: 'Aplica anti-heal; salí con W o matala antes de que complete la canalización.' }
    ]
  },
  {
    enemyId: 'Leblanc',
    enemyName: 'LeBlanc',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Respetá su pico de nivel 2-3 y su amenaza de gank setup con Cadena; usá tu W para esquivar la vuelta de su W o cortar el segundo tick de su E.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3158,
      core: [4629, 3089, 3102],
      situational: [3157, 3137, 4645]
    },
    explanation: {
      laning: 'LeBlanc intentará abusar de su combo W+Q+auto (Electrocutar) en niveles 2-5 para bajarte rápido y controlar la línea. Mantenete detrás de los súbditos para bloquear su E (Cadenas Etéreas) y dejá que Coraza Ósea absorba su primer combo; luego aprovechá los 14-18 segundos de enfriamiento de su Distorsión para curarte con Q sobre los minions y empujar. Nunca te quedes en línea con menos del 50% de vida cuando tenga Flash y R disponibles, porque un flash+Q+W+R+Ignite te borra antes de que reacciones. Con Escudo de Doran + Segundo/Coraza Ósea + tu primer back de MR o Jonias empezás a outsustainerar su maná.',
      midLate: 'En mid game LeBlanc brilla cazando en rotaciones oscuras y flanqueando por paredes con doble W, así que Velo de la Banshee es increíble como 3er ítem para anular su pick potential. En 5v5 tu valor es muchísimo mayor: cuando LeBlanc salte hacia adelante para pokear con W, dejale preparada tu E cargada en la marca de retorno o tirale R encima para forzar su pasiva al instante. Si lográs llegar sano a 3 objetos, ya no puede matarte y la destrozás en peleas grupales.',
      tips: [
        'Cuidado con tu W: si ya te conectó el primer impacto de E (Cadenas Etéreas), meterte al Charco NO rompe la cadena; necesitás salir de su rango antes de 1.5s o usar W para evitar que te pegue el proyectil inicial.',
        'Cuando active su pasiva (Imagen Especular), la LeBlanc real es la que no tiene efectos visuales raros o a la que le dejaste marcada tu R (Hemoplaga solo sigue en la verdadera).',
        'Si gasta W para limpiar la ola de minions, caminá hacia adelante y castigala con Q potenciada durante toda la ventana de enfriamiento.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sello de Malicia', cd: '6s', note: 'Por sí sola hace poco daño; solo es peligrosa cuando la detona con W o E.' },
      { key: 'W', name: 'Distorsión', cd: '18s - 10s', note: 'Su único waveclear y escape real; 18s de CD en niveles tempranos es tu mejor ventana de castigo.' },
      { key: 'E', name: 'Cadenas Etéreas', cd: '14s - 10s', note: 'Si te encadena, te habilita un gank fácil; mantené un minion siempre adelante.' },
      { key: 'R', name: 'Mímica', cd: '50s - 30s', note: 'Cooldown muy bajo en mid-late; respetá sus ángulos desde la niebla de guerra.' }
    ]
  },
  {
    enemyId: 'Lissandra',
    enemyName: 'Lissandra',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Mantenete fuera de la línea de esquirlas de su Q detrás de los súbditos y guardá tu W para esquivar su W o retrasar el engage cuando llegue su jungla.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8300,
      secondary: [8304, 8347],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3137],
      situational: [3157, 3102, 4633]
    },
    explanation: {
      laning: 'En 1v1 puro Lissandra no tiene daño para matarte nunca y su rango base es corto, pero su peligro real es el gank setup absurdo con E+W+R desde nivel 6. En niveles 1-5 parate al costado de los súbditos para que su Q al impactar al minion no te alcance con la explosión trasera, y castigala cada vez que se acerque a farmear. Si ves que Lissandra tira su garra (E) hacia adelante de la nada, retrocedé o tirá W de inmediato porque su jungla casi seguro está en el arbusto. Con Botas Jonias y Sello Oscuro dominás la línea y escalás libre.',
      midLate: 'En teamfights Lissandra intentará flanquear con E+Flash+W+R sobre vos o tu ADC para generar esclavos de hielo en cadena. Tené presente que su R es point-and-click, pero tiene un pequeño tiempo de casteo: si estás atento con el cursor encima, podés reaccionar con W cuando te tira W y obligarla a auto-ultearse. En peleas extendidas tu daño en área y curación superan ampliamente a Lissandra una vez que gasta su rotación defensiva.',
      tips: [
        'Nunca te pares en línea recta detrás de un minion con poca vida: el rango de su Q se extiende muchísimo al explotar.',
        'Si Lissandra usa E para limpiar o escapar, queda sin movilidad por más de 20 segundos en early.',
        'Podés tirar tu R (Hemoplaga) justo antes de que se tire R a sí misma (estasis): la marca sigue aplicada y explota apenas salga del hielo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Fragmento de Hielo', cd: '8s - 4s', note: 'Es su única herramienta de poke y waveclear rápido.' },
      { key: 'W', name: 'Anillo de Escarcha', cd: '10s - 8s', note: 'Te inmoviliza alrededor suyo; si usás Fase Veloz o W antes de que cierre la distancia, no te alcanza.' },
      { key: 'E', name: 'Camino Glacial', cd: '24s - 12s', note: '24 segundos de CD a nivel 1; avisá a tus aliados cuando la gaste.' },
      { key: 'R', name: 'Tumba Congelada', cd: '120s - 80s', note: 'Si la usa defensivamente sobre sí misma, prepará tu E cargada y Q potenciada para el instante que termine.' }
    ]
  },
  {
    enemyId: 'Lux',
    enemyName: 'Lux',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Botas tempranas y control de espacio anulan su Q; en cuanto falla el Atar (Q), activás Ghost o Fase Veloz para correrla o farmear libremente.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8300,
      secondary: [8304, 8347],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [3152, 4629, 3089],
      situational: [3137, 4645, 3102]
    },
    explanation: {
      laning: 'Lux te incomoda un poco en niveles 1-4 con su E (Singularidad Brillante) + pasiva mientras intenta mantenerte bajo torre. Mantenete siempre detrás de al menos dos súbditos (su Q solo pega a dos unidades) y usá tu Q constantemente para sostener todo su desgaste. A partir de nivel 6 tené mucho cuidado de no caminar con poca vida por ángulos predecibles donde una Q te asegure su combo E+R, aunque si tenés W lista podés esquivar la Q o incluso meterte al charco antes de que caiga su R. Con Botas Jonias y Cinturón Cohete empezás a castigarla cada vez que tire Q al aire.',
      midLate: 'Lux es totalmente inmóvil y depende al 100% de acertar su Q para sobrevivir en rotaciones y escaramuzas. En mid-late buscá flanqueos con Ghost + Cinturón Cohete + Flash: podés pasar por encima de su Q usando W y explotarla en un segundo con R+E+Q antes de que tire su escudo. Su definitiva tiene un cooldown muy corto para limpiar oleadas, así que tratá de forzar peleas fuera de sus asedios bajo torre.',
      tips: [
        'Si Lux te pega la Q, podés tirar W justo antes de que impacte el láser de su R para sobrevivir aunque quedes rootado por un instante (mejor: usá W para esquivar el proyectil de Q).',
        'Cuando Lux gasta su E para limpiar los súbditos magos, caminá hacia adelante y zoneala de los melees.',
        'Cinturón Cohete Hextech es oro puro contra ella: esquivás la Q hacia un costado y le quedás pegado.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Hechizo Luminoso', cd: '11s - 9s', note: 'Si la falla, es carne de cañón para tu Ghost + R + E + Q.' },
      { key: 'W', name: 'Barrera Prismática', cd: '14s - 10s', note: 'Escudo doble; tratá de burstear antes de que vuelva el bumerán.' },
      { key: 'E', name: 'Singularidad Brillante', cd: '10s - 8s', note: 'Tarda en llegar y detonar; podés esquivarla caminando hacia adelante si ella la tira detrás tuyo.' },
      { key: 'R', name: 'Chispa Final', cd: '60s - 40s', note: 'Muy bajo cooldown; nunca backees en visión con menos del 40% de vida.' }
    ]
  },
  {
    enemyId: 'Malzahar',
    enemyName: 'Malzahar',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Rompele su escudo pasivo con Q1 o autoataques antes de comprometer tu combo y respetá su Flash+R cuando el jungla enemigo ronde por mid.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8300,
      secondary: [8304, 8347],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [3152, 4629, 3089],
      situational: [3137, 3157, 3102]
    },
    explanation: {
      laning: 'Malzahar te obliga a jugar una línea pasiva de pusheo constante desde nivel 4-5, donde tira E+W en los súbditos y se va hacia atrás. Tu prioridad en niveles tempranos es matar sus voidlings (W) rápidamente con una E corta o autoataques para que la E (Visiones Maléficas) no salte hacia vos mientras farmeás bajo torre. A partir de nivel 6 nunca juegues sin visión de los arbustos laterales ni camines hacia su torre sin Flash, porque Flash+R de Malzahar con cualquier jungla es muerte segura aunque tengas W. Sin embargo, si lográs sostener un 9-10 CS/min con Teleport, escalás muchísimo más duro que él en teamfights.',
      midLate: 'En mid-late Malzahar va a guardar su R exclusivamente para frenar tu entrada con Ghost+Flash sobre su ADC. Por eso necesitás paciencia antes de lanzarte de cabeza: esperá a que otro compañero fuerce la R de Malzahar, o rompele su pasiva con el activo de Cinturón Cohete Hextech antes de soltar tu Hemoplaga. También podés cargar la E y entrar en W justo cuando te tire Q para no quedar silenciado en medio de su equipo.',
      tips: [
        'Tu W (Charco de Sangre) NO cancela la R de Malzahar si ya te la aplicó, pero podés tirar E cargada justo antes de recibir la supresión: la E se suelta sola y le hace daño mientras te canaliza.',
        'Rompele el escudo pasivo con un autoataque o con los cohetes de Cinturón Cohete Hextech antes de usar R+Q potenciada.',
        'Matá siempre sus bichitos (W) de inmediato con un toque rápido de E para cortarle el push.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Llamado del Vacío', cd: '6s', note: 'Te silencia y reinicia la duración de su E; esquivalo lateralmente o caminá fuera de la línea.' },
      { key: 'W', name: 'Enjambre del Vacío', cd: '8s', note: 'Una E rápida de Vlad borra todos los voidlings y te da oro extra.' },
      { key: 'E', name: 'Visiones Maléficas', cd: '15s - 7s', note: 'No te pares al lado de un minion infectado por morir para no comerte el contagio gratis.' },
      { key: 'R', name: 'Tenaza Infernal', cd: '140s - 100s', note: 'Ventana larga si la gasta; avisá al equipo que no tiene supresión por 2 minutos.' }
    ]
  },
  {
    enemyId: 'Orianna',
    enemyName: 'Orianna',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Sobreviví a su presión brutal de niveles 1-5 con Segundo Aire y Escudo de Doran; una vez que tenés Botas Jonias y Cinturón Cohete, podés castigar su inmovilidad.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8444, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3158,
      core: [3152, 4629, 3089],
      situational: [3137, 3157, 3102]
    },
    explanation: {
      laning: 'Orianna es un clásico bully de mid contra Vladimir porque su rango con la bola (Q+W) y el daño extra de sus autoataques te niegan prioridad desde el nivel 1. Mantenete fuera del rango de la bola en la wave para no darle ambos—farm y poke—al mismo tiempo, y aprovechá tu Q junto con Segundo Aire para aguantar hasta el primer back. No intentes forzar trades largos si tiene Aery y su E (escudo) disponibles, porque te gana corriendo hacia atrás. Con Botas Jonias y Códice/Alternador empezás a igualar la limpieza de oleadas y a buscar ventanas cuando gaste la Q lejos de su cuerpo.',
      midLate: 'En teamfights Orianna buscará esconder la bola en un tanque iniciador para tirar una R de 3-4 personas. Tu trabajo es flanquear con Cinturón Cohete o Ghost+Flash desde un ángulo opuesto al frente de batalla para obligarla a usar su R defensivamente sobre sí misma. Si lográs reaccionar con W al sonido y animación inicial de su Onda de Choque (R), anulás su mayor herramienta de pelea y la matás en el rebote.',
      tips: [
        'Mirá siempre la posición de la bola en el suelo, no solo a Orianna: si la bola está lejos tuyo, tardará más en viajar y podés avanzar a tirar Q.',
        'Tu W esquiva el tirón y el daño de su R (Onda de Choque) si la presionás durante los ~0.75 segundos de carga.',
        'Llevá Teleport para no perder oleadas cuando te obligue a backear en los primeros 6 minutos.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Orden: Atacar', cd: '6s - 3s', note: 'En niveles 1-3 tiene 6s de CD; si mueve la bola hacia un minion lateral, podés adelantarte.' },
      { key: 'W', name: 'Orden: Disonancia', cd: '7s', note: 'Gasta muchísimo maná temprano si la spamea; obligala a elegir entre poke y push.' },
      { key: 'E', name: 'Orden: Proteger', cd: '9s', note: 'Le da armadura, MR pasiva y escudo; esperá que expire o tirale R antes de comprometer todo.' },
      { key: 'R', name: 'Orden: Onda de Choque', cd: '110s - 80s', note: 'Si la falla o la gastás con tu W, Orianna queda totalmente sin peel.' }
    ]
  },
  {
    enemyId: 'Qiyana',
    enemyName: 'Qiyana',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Respetá su pico de nivel 3 con doble Q y su combo de arbusto/río; armá Armadura temprana si va por delante y usá W para esquivar su R o su Q de hielo.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8237],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3157, 3089],
      situational: [4645, 3137, 4646]
    },
    explanation: {
      laning: 'A nivel 1 y 2 Qiyana es muy débil y podés castigarla libremente con Q y autoataques con Aery para sacarle ventaja de vida. A partir de nivel 3 su burst con E+Q(hielo)+W+Q(roca) + Ignite te puede matar si no respetás Coraza Ósea o si te parás con menos del 65% de vida. Mantené la oleada controlada en el medio o cerca de tu torre y alejate de las paredes en nivel 6 para que no tenga ángulo gratis de definitiva. Una vez comprás Brazalete del Buscador o terminás Botas + Sello, su amenaza de 100-0 cae muchísimo y la superás en todos los trades.',
      midLate: 'Qiyana brilla en peleas de río, dragón y barón gracias al rango masivo de su R por las paredes de la jungla. Antes de cada objetivo, avisá a tu equipo que no se agrupe pegado a los muros y guardá tu W estrictamente para esquivar la explosión de su definitiva si se lanza con Flash+E+R. En teamfights de 5v5, tu E cargada y tu Hemoplaga la golpean incluso aunque se esconda en su Q de arbusto (invisibilidad).',
      tips: [
        'Si Qiyana te salta con E cuando tiene elemento de Hielo (celeste), presioná W justo en el dash para evitar que el root conecte.',
        'Cuando se vuelva invisible dentro de su Q de Arbusto (verde), cargá tu E y mantenete cerca de los límites del círculo para pegarle igual.',
        'Nunca pelees contra Qiyana pegado a la pared del río o de los pájaros cuando tenga R disponible.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Filo de Ixtal', cd: '7s', note: 'Se resetea con su W; una vez tira dos Q seguidas queda sin daño por ~6 segundos.' },
      { key: 'W', name: 'Terraformar', cd: '7s', note: 'Mirá qué elemento agarra: Hielo = peligro de gank/all-in, Arbusto = quiere tradear seguro, Roca = quiere rematarte.' },
      { key: 'E', name: 'Audacia', cd: '11s - 7s', note: 'Solo puede usarla sobre un objetivo; si la gasta sobre un minion para escapar, podés perseguirla.' },
      { key: 'R', name: 'Talento Supremo', cd: '120s', note: 'Si no estás pegado a una pared o al río/arbusto, la onda expansiva no stunea.' }
    ]
  },
  {
    enemyId: 'Renekton',
    enemyName: 'Renekton',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Manejá la distancia fuera de su E1+W cuando tenga 50 de furia; si lográs baitear o poolerar su W potenciada, lo kiteás y lo superás desde nivel 7-9.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 4633, 3089],
      situational: [3157, 3165, 3137]
    },
    explanation: {
      laning: 'Renekton intentará cargar 50 de furia sobre los primeros súbditos y castigarte con E1 a través de un minion + W potenciada + Q + E2 hacia atrás sin darte tiempo a responder. Respetá muchísimo su rango efectivo de doble dash cuando su barra de furia brilla en rojo, y mantené la oleada cerca de tu torre para que no pueda correrte con su R. Cada vez que Renekton gaste su Q en la wave o falle su E, caminá hacia adelante y metele Q potenciada + auto + E. A partir de nivel 7-9 con Botas Jonias e Impulso Cósmico, sus cooldowns largos no pueden competir con tu sustain y movilidad.',
      midLate: 'En sidelane Renekton cae bastante en 1v1 contra Vladimir a partir de 2-3 items siempre que no te dejes stunear sin Coraza Ósea/W cuando esté full furia. En teamfights de 5v5 tu impacto es abismalmente superior: mientras Renekton intenta hacer frontline o flanquear con un único dash de entrada, vos llegás a toda su backline con Ghost + Flash. Si el equipo rival tiene mucha curación adicional, considerá Cortacuras tras tu segundo objeto.',
      tips: [
        'Si ves a Renekton activar su W (le brillan las cuchillas) y lanzarse con E hacia vos, presioná W de inmediato: esquivás el stun o lo retrasás lo suficiente para salir con Fase Veloz.',
        'Recordá que la W potenciada de Renekton (50+ de furia) destruye escudos y stunea por 1.5s, pero no te puede pegar si ya estás dentro del Charco.',
        'Cuando gaste E1+E2 para farmear o retroceder, tenés 16 segundos en early donde es un saco de boxeo sin movilidad.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sacrificio del Manso', cd: '7s', note: 'Sin Q pierde su curación y gran parte de su empuje.' },
      { key: 'W', name: 'Depredador Implacable', cd: '16s - 10s', note: 'El cooldown más importante de su kit; si lo gasta en un minion o lo esquivás con W, ganás el trade largo.' },
      { key: 'E', name: 'Cortar y Trocear', cd: '16s - 12s', note: 'Si no golpea nada con E1 no obtiene E2; alejate de los súbditos bajos cuando quiera entrar.' },
      { key: 'R', name: 'Dominus', cd: '120s - 80s', note: 'Le da vida máxima al instante y furia pasiva; no lo all-inees a poca vida asumiendo que lo ejecutás.' }
    ]
  },
  {
    enemyId: 'Ryze',
    enemyName: 'Ryze',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'Evitá pararte cerca de los súbditos marcados con su E (Flujo) para que no te rebote la Q y respetá su combo EW (root) cuando su jungla pueda gankear.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8444, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3158,
      core: [3152, 4629, 3089],
      situational: [3137, 3157, 3102]
    },
    explanation: {
      laning: 'Ryze tiene un empuje de oleadas muy superior al tuyo desde su primer back con Catalizador/Lágrima y un DPS sostenido difícil de aguantar en trades largos. Mantenete siempre a distancia del rebote de su E en los súbditos para obligarlo a gastar maná extra si quiere pokearte, y nunca te extiendas sin visión porque su E+W (root point-and-click de 1.5s) es uno de los mejores setups para ganks del juego. Tu plan en línea es igualar el farm lo mejor posible usando Segundo Aire y Q para sostenerte, aprovechando ventanas cortas apenas gaste E+Q en la wave. Con Botas Jonias y Cinturón Cohete empezás a encontrar ángulos de burst.',
      midLate: 'En sidelane Ryze se vuelve muy tanque con Vara de las Edades + Abrazo del Serafín + Corazón de Hielo/Malignidad y además limpia las waves en dos segundos para rotar con su R. No intentes forzar duelos largos 1v1 si tiene el escudo del Serafín arriba y no lo podés one-shotear. En teamfights de 5v5 tu rango efectivo con R+E+Q y Flash+Ghost sobre la backline suele ser más determinante que el corto rango de Ryze, especialmente si lográs evitar su root con tu posición.',
      tips: [
        'Cuidado con el EW de Ryze: como la W es instantánea si ya tenés la marca de E encima, podés usar tu W (Charco) apenas veas la marca de E y se acerque en rango para evitar que su jungla te siga.',
        'Llevá Lente Revelador o wards profundos en los laterales para detectar las rotaciones rápidas de su R (Distorsión del Reino) hacia bot o top.',
        'En mid-late necesitás Penetración Mágica (Báculo/Criptoflor) y Rabadon para atravesar el escudo gigante de Serafín + HP de Vara.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Descarga Eléctrica', cd: '5s (se resetea con W/E)', note: 'Es un skillshot lineal; movete lateralmente detrás de súbditos sanos para cortarle la cadena.' },
      { key: 'W', name: 'Prisión Rúnica', cd: '13s - 9s', note: 'Sin W no tiene forma de frenar tu avance con Ghost o Fase Veloz.' },
      { key: 'E', name: 'Flujo de Hechizos', cd: '3.5s - 2.5s', note: 'Si te aplica E y ya tiene W arriba, retrocedé un paso hasta que expire la marca.' },
      { key: 'R', name: 'Distorsión del Reino', cd: '180s - 120s', note: 'Sirve para rotar en manada o escapar de sidelane; si la canaliza frente a vos sin CC, seguilo o empujá otra línea.' }
    ]
  },
  {
    enemyId: 'Sylas',
    enemyName: 'Sylas',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Jugá detrás de tus súbditos para bloquear su E2, castigá su nivel 1 con Q+Aery y guardá Ignite o Cortacuras para anular la curación de su W en all-ins.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8237],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3089, 3165],
      situational: [3157, 3137, 4633]
    },
    explanation: {
      laning: 'Sylas quiere saltarte encima desde nivel 2-3 con E1+E2+W+pasiva para forzar intercambios sangrientos donde su curación y Electrocutar/Conquistador te sorprenden. Tu mejor defensa es pararte detrás de tus melees para que nunca tenga línea limpia de E2 y pokearlo constantemente con Q + autoataques cuando intente farmear. A partir de nivel 6 tené en cuenta que tu propia R (Hemoplaga) es una definitiva buenísima para que Sylas robe en escaramuzas, ya que escala con su AP y lo cura muchísimo. Si manejás el spacing y no te comés sus cadenas gratis, a partir de 2 objetos tu escalado y DPS en área lo dejan atrás.',
      midLate: 'En peleas grupales Sylas suele tirarse de cabeza sobre tu equipo usando tu propia Hemoplaga robada para aguantar con W. Guardá tu Ignite o Morellonomicón para aplicárselo ni bien salte adentro y usá tu W para esquivar la segunda explosión de su Q o su E2. Como Vladimir tiene mejor alcance de daño en área continuo con E+Q en cooldown bajo, en teamfights largas terminás ganando siempre que no te dejes cazar solo en un pasillo.',
      tips: [
        'Usá tu W (Charco de Sangre) específicamente para esquivar el impacto de su E2 (Rapto): sin el knock-up de E2 pierde muchísima fuerza de combo y setup.',
        'Tirale Ignite justo antes de que use su W (Matarreyes) o cuando esté por debajo del 40% de vida para cortarle ese pico de curación.',
        'Recordá que si Sylas roba tu R, igual necesita los 4 segundos para que explote; podés usar W o Zhonya si ves que te va a rematar.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Azote de Cadenas', cd: '11s - 7s', note: 'La segunda explosión tiene un retraso marcado; salí del cruce antes de que detone.' },
      { key: 'W', name: 'Matarreyes', cd: '12s - 6s', note: 'Cura muchísimo más cuanto menos vida tiene; nunca confíes en rematarlo sin Ignite o Q potenciada.' },
      { key: 'E', name: 'Absolver / Rapto', cd: '13s - 9s', note: 'Si falla las cadenas de E2, queda totalmente vendido durante ~10 segundos para que lo corras.' },
      { key: 'R', name: 'Apropiación', cd: '80s - 40s', note: 'Tiene un indicador sobre su cabeza de qué definitiva robó; respetá el doble Hemoplaga en nivel 6-11.' }
    ]
  },
  {
    enemyId: 'Syndra',
    enemyName: 'Syndra',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Respetá su empuje y su Q+E de rango largo en los primeros niveles; usá tu W para esquivar su combo de stun o la mayor parte de los proyectiles de su R.',
    spells: ['SummonerFlash', 'SummonerHaste'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8444, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3158,
      core: [3152, 4629, 3089],
      situational: [3102, 3157, 3137]
    },
    explanation: {
      laning: 'Syndra castiga muy fuerte en niveles 1-5 con Q+W+auto cada vez que das un paso hacia adelante para farmear un súbdito. Mantenete fuera de la línea recta entre ella y sus esferas en el suelo para no recibir un Q+E (Dispersar a los Débiles) gratis, y aprovechá Segundo Aire + Escudo de Doran + Q para sostener la línea hasta las primeras botas. Tu gran ventana de presión llega apenas Syndra gasta su E: durante ~15 segundos es un mago totalmente inmóvil vulnerable a tu Ghost o Cinturón Cohete. En nivel 6 nunca te quedes en línea bajo el 55% de vida sin W disponible porque su R ejecuta a partir del umbral de astillas.',
      midLate: 'En mid-late game Syndra intentará one-shotear o stunear a distancia en pasillos estrechos mientras acumula 100-120 astillas. Vos tenés la ventaja de que tu W puede hacer que las esferas de su R (Poder Desatado) desaparezcan o no impacten si la activás apenas empieza a lanzar las bolas. Buscá flanqueos rápidos con Ghost + Cinturón Cohete + Flash: cuando Syndra gasta su E defensivamente y no te da, muere de un solo combo.',
      tips: [
        'Si Syndra te tira su R (Poder Desatado), presioná W de inmediato: todas las esferas que todavía no impactaron caen al suelo sin hacerte daño.',
        'Mirá dónde deja sus esferas viejas en el piso: nunca camines formando una línea recta entre Syndra y una esfera tirada.',
        'Velo de la Banshee o Reloj de Arena de Zhonya son espectaculares de 3er/4to ítem si su equipo gira alrededor de cazarte con Q+E.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Esfera Oscura', cd: '7s', note: 'Cada vez que la tira sobre súbditos es una astilla que junta; no le regales hits dobles.' },
      { key: 'W', name: 'Fuerza de Voluntad', cd: '12s - 8s', note: 'La ralentización prepara su Q+E; movete en zigzag cuando levante un minion o esfera.' },
      { key: 'E', name: 'Dispersar a los Débiles', cd: '17s', note: 'Cooldown altísimo y su única herramienta de escape; apenas la falle, activá Ghost o caminá encima.' },
      { key: 'R', name: 'Poder Desatado', cd: '120s - 80s', note: 'A partir de 100 astillas ejecuta por debajo del 15% de vida; no te confíes sin W ni Zhonya.' }
    ]
  },
  {
    enemyId: 'Viktor',
    enemyName: 'Viktor',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Aguantá el desgaste de su E y su Q+escudo en early con Segundo Aire; cuando evolucione la E y empuje rápido, buscá flanqueos en mid-late donde explotás a su equipo.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8200,
      keystone: 8230,
      primary: [8275, 8210, 8236],
      secondaryTree: 8400,
      secondary: [8444, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3158,
      core: [3152, 4629, 3089],
      situational: [3137, 3157, 4645]
    },
    explanation: {
      laning: 'Viktor es uno de los mejores bullies de línea contra Vladimir porque te castiga con Q+auto (escudo + Aery) si te acercás a tradear y te pokea desde afuera de tu rango con su E (Rayo Hextech). Parate al costado de la wave para que no te golpee a vos y a los súbditos con el mismo láser, y usá tu Q para curarte en cada ventana. No intentes forzar trades largos si Viktor ya tiene su escudo de Q arriba; esperá a que gaste E para limpiar y recién ahí acercate a farmear tranquilo. Con Teleport y Segundo Aire llegás sano a nivel 7-9 para empezar a limpiar oleadas completas con E+Q.',
      midLate: 'Una vez que Viktor evoluciona su E y Q, gana muchísimo kiteo y empuje de línea, haciendo difícil atraparlo sin flanqueos o sin usar Cinturón Cohete + Flash + Ghost. En teamfights ambos escalan brutalmente, pero Vladimir tiene mayor capacidad de sumergirse en la backline enemiga sin depender de que el rival camine hacia adelante. Cuando entres sobre Viktor, tirale tu combo antes de que su W (Campo Gravitatorio) alcance a stunearte, o usá W para atravesarlo sin quedar clavado.',
      tips: [
        'Tu W (Charco de Sangre) evita la acumulación de cargas del Campo Gravitatorio (W) de Viktor o te deja salir rápido antes del stun.',
        'Recordá que el láser de Viktor (E) tiene un segundo impacto tras la evolución; nunca vuelvas a pisar la línea donde pasó el primer rayo.',
        'Cinturón Cohete Hextech te permite cerrar los 600-700 de distancia que Viktor intenta mantener con su Q evolucionada.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Transferencia de Potencia', cd: '9s - 5s', note: 'El escudo le hace ganar todos los trades cortos en early; buscá meterle Q cuando esté en CD.' },
      { key: 'W', name: 'Campo Gravitatorio', cd: '17s - 13s', note: 'Su única defensa de zona contra engages; rodealo o atravesalo con W.' },
      { key: 'E', name: 'Rayo Hextech', cd: '12s - 8s', note: 'En niveles 1-4 tiene 12s de enfriamiento; es tu momento para adelantarte a tomar control del wave.' },
      { key: 'R', name: 'Tormenta del Caos', cd: '120s - 80s', note: 'Interrumpe canalizaciones al instante en el impacto inicial y sigue persiguiéndote en área.' }
    ]
  },
  {
    enemyId: 'Yasuo',
    enemyName: 'Yasuo',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Rompele el escudo pasivo con un autoataque antes de usar Q, recordá que tu Q atraviesa su Muro de Viento pero tu E es proyectil y respetá sus dashes en nivel 1-2.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8237],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3157, 3089],
      situational: [3137, 4645, 4633]
    },
    explanation: {
      laning: 'En niveles 1-2 Yasuo tiene mucha presión si logra meterse encima tuyo saltando con E entre los súbditos con Compás Letal, así que mantené distancia de tus propios minions cuando cargue el tornado (Q3). La interacción más importante de este matchup es conocer qué atraviesa su Muro de Viento: tu Q y tu R SÍ pasan por encima del muro porque no son proyectiles, mientras que los proyectiles de sangre de tu E SÍ son bloqueados. Por eso debés romperle el escudo de su pasiva con un autoataque antes de castigarle con Q potenciada, y conservar la W para esquivar su tornado a quemarropa. A partir de nivel 7-9 con Botas Jonias y Brazalete/Impulso Cósmico empezás a superarlo en daño explosivo y sustain.',
      midLate: 'En sidelane tenés que tener cuidado si hay una oleada gigante de tus súbditos atrás tuyo, porque le da movilidad infinita para esquivar tu E y correrte; peleá en espacios limpios o esperá a limpiar primero. En teamfights de 5v5 tu impacto con R+E+Q en área sobre su equipo suele ser mucho más consistente si evitás regalarle un knock-up gratuito que active su R. Si Yasuo gasta su Muro de Viento temprano en la pelea, queda completamente vulnerable a tu E cargada.',
      tips: [
        'Tu Q (Transfusión) y tu R (Hemoplaga) NO son proyectiles: ignoran el Muro de Viento (W) de Yasuo; en cambio, los proyectiles de tu E SÍ quedan bloqueados por el muro.',
        'Siempre tirale un autoataque rápido para bajarle el escudo de su pasiva antes de gastar tu Q potenciada (Carmesí).',
        'Guardá tu W para esquivar su Q3 (tornado) cuando te intente enganchar con E+Q3; sin levantamiento no puede tirar R.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Tempestad de Acero', cd: '4s - 1.33s', note: 'Cuando pierde las cargas de Q3 tras 6 segundos, su amenaza de all-in cae en picada.' },
      { key: 'W', name: 'Muro de Viento', cd: '25s - 17s', note: 'Cooldown larguísimo; si lo gasta en la línea o en teamfight, durante 20s le podés soltar la E cargada encima sin miedo.' },
      { key: 'E', name: 'Hoja Cortante', cd: '0.5s - 0.1s (8s-6s por objetivo)', note: 'No puede volver a dashear sobre el mismo minion o campeón durante varios segundos; aprovechá esa pausa para alejarte.' },
      { key: 'R', name: 'Último Aliento', cd: '70s - 30s', note: 'Tras tirarla gana 50% de penetración de armadura adicional en críticos; si sobrevivís con W o Zhonya, kitealo hacia atrás.' }
    ]
  },
  {
    enemyId: 'Yone',
    enemyName: 'Yone',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Castigá su nivel 1-2 con Aery, esquivá su Q3 y su R con tu W y no persigas su espíritu cuando active E: parate cerca de la marca de retorno para castigarlo al volver.',
    spells: ['SummonerFlash', 'SummonerDot'],
    runes: {
      primaryTree: 8200,
      keystone: 8214,
      primary: [8275, 8210, 8237],
      secondaryTree: 8400,
      secondary: [8473, 8453],
      shards: ['Aceleración de Habilidad', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1082, 2031],
      boots: 3158,
      core: [4629, 3157, 3089],
      situational: [4645, 3137, 4633]
    },
    explanation: {
      laning: 'A diferencia de Yasuo, Yone no tiene Muro de Viento ni movilidad infinita entre súbditos, por lo que podés abusar muchísimo de él en niveles 1-2 con Q + autoataques y Aery. A partir de nivel 3 su patrón estándar es cargar Q3 y lanzarse con E+Q3+W+autos para luego volver seguro con E2 sin que puedas devolverle el daño si corrés hacia atrás. Tu respuesta óptima cuando active su E para entrar es esquivar su Q3 con tu W (o caminar lateralmente) y colocar tu cuerpo cerca de su sombra de retorno para pegarle R+E+Q en el instante en que regrese. En nivel 6 guardá siempre tu W o Flash para salir del rectángulo rojo de su R.',
      midLate: 'En sidelane Yone escala muchísimo con críticos y Hoja del Rey Arruinado, así que si no lo podés matar en un combo con R+Ignite, evitá peleas largas sin Zhonya o tus cooldowns arriba. En teamfights de 5v5 tu aporte suele ser más explosivo si lográs aplicar Hemoplaga cuando Yone se compromete hacia adelante con E+R, obligándolo a regresar con poca vida mientras vos ya borraste a su backline.',
      tips: [
        'Tu W (Charco de Sangre) esquiva perfectamente tanto el dash de su Q3 como el impacto completo de su R (Destino Sellado) si reaccionás durante la animación roja en el piso.',
        'Cuando Yone usa E (Alma Desatada) para correrte, muchas veces conviene caminar hacia su cuerpo original en vez de alejarte de él: al expirar su E queda clavado justo donde te espera tu E cargada + Q potenciada.',
        'A nivel 1-2 metele toda la presión posible antes de que tenga E y W para tradear.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Acero Mortal', cd: '4s - 1.33s', note: 'Cuando tiene los remolinos alrededor (Q3), mantené distancia hasta que expiren o tirá W lateralmente.' },
      { key: 'W', name: 'Cuchilla Espiritual', cd: '14s - 6s', note: 'Le da un escudo instantáneo por el cono; esperá 1.5s a que caiga el escudo antes de soltar tu Q potenciada.' },
      { key: 'E', name: 'Alma Desatada', cd: '22s - 10s', note: 'Su cooldown clave en línea: durante esos 22s en early es totalmente vulnerable a que lo zonees de la wave.' },
      { key: 'R', name: 'Destino Sellado', cd: '120s - 80s', note: 'Tiene un tiempo de canalización visible en el suelo; ideal para usar W y dejarlo solo del otro lado.' }
    ]
  }
];
