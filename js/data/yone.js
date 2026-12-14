window.VLADSUO_MATCHUPS = window.VLADSUO_MATCHUPS || {};
window.VLADSUO_MATCHUPS.yone = [
  {
    enemyId: 'Ahri',
    enemyName: 'Ahri',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Fuerza su E con tu E lateralmente, absorbe su poke con Segundo Aire y castiga cada carga de R que gaste.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 6333, 3026]
    },
    explanation: {
      laning: 'A nivel 1 cede el primer push si empieza con W para no regalar vida gratis y sostente con Escudo de Doran más Segundo Aire. A partir de nivel 3, carga Q2 en minions, activa E en diagonal hacia ella para esquivar su Encanto (E) de forma preventiva y conecta Q3 + W + autoataques antes de volver con E2. Mantén la oleada cerca de tu torre para que su Q no pueda limpiar y pokear al mismo tiempo sin exponerse a un all-in largo.',
      midLate: 'En sidelane Ahri depende de su R para escapar de tu engage, así que busca flanqueos con E sobre muros y guarda tu R para seguir su primer o segundo dash de Impulso Espiritual. Con BotRK y 100% de crítico la amenazas de un combo en cualquier rotación lateral mientras limpias oleadas más rápido que ella.',
      tips: [
        'Si Ahri te lanza su Encanto justo cuando casteas R o vuelves con E2, la animación imparable de tu R ignora el desplazamiento y tu retorno de E2 te saca de su rango de seguimiento.',
        'Lanza E en ángulo de 45 grados respecto a ella en lugar de correr en línea recta; la mayoría de las Ahri en high elo tiran E hacia tu punto de origen o directamente frente a tu modelo.',
        'Cuando gaste W para lasthitear o tradear en niveles bajos, pierde su herramienta principal de kiting y puedes extender el trade con Compás Letal.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Orbe del Engaño', cd: '7s', note: 'Castiga cuando vuelve el orbe si falla el daño verdadero y queda sin waveclear.' },
      { key: 'W', name: 'Fuego Zorruno', cd: '9s - 5s', note: 'Su velocidad de movimiento para kitear; entra justo tras expirar.' },
      { key: 'E', name: 'Encanto', cd: '14s - 12s', note: 'Ventana principal de all-in: si la falla contra tu E lateral, persíguela todo el carril.' },
      { key: 'R', name: 'Impulso Espiritual', cd: '130s - 90s', note: 'Cuenta sus 3 cargas; sin R está obligada a jugar detrás de su torre.' }
    ]
  },
  {
    enemyId: 'Akali',
    enemyName: 'Akali',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Sobrevive al burst de su velo con W en área y abusa de su enfriamiento de W y E con trades repetidos de E.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3156, 3091, 6333]
    },
    explanation: {
      laning: 'En niveles 1 y 2 tienes ventaja de DPS con Q y Compás Letal si esquivas el borde de su Q para no darle el autoataque potenciado gratis. Desde nivel 3, nunca gastes E2 de forma predecible si aún tiene E1 disponible o te seguirá hasta tu cuerpo original. Cuando tire su Velo del Crepúsculo (W), barre la nube con tu W y Q3 para obtener escudo e interrumpir su posicionamiento, o simplemente recula con E2 hasta que expire.',
      midLate: 'Akali quiere cazar a tus carries en midgame o forzarte en sidelane si tiene Ignición, pero con Arcoescudo Inmortal y Fauces o Al Filo de la Cordura superas su burst y la ganas en duelo sostenido. En teamfights usa E+R sobre los flancos antes de que ella pueda entrar sobre tu backline.',
      tips: [
        'Si Akali te marca con E1 y activa E2 hacia ti mientras estás en tu E, espera a que esté a medio vuelo para presionar E2 y arrastrarla bajo tu torre.',
        'Tu W golpea un cono enorme e invisible dentro de su humo: úsala apenas entre en su W para ganar escudo y revelar su silueta por un instante con el impacto.',
        'Guarda tu R para cancelar el trayecto de su R2 o castearla hacia atrás cuando use R1 sobre ti y quede exactamente detrás de tu modelo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Pleno de Cinco Puntas', cd: '1.5s', note: 'Consume muchísima energía al inicio; fuerza trades cuando baje de 80 de energía.' },
      { key: 'W', name: 'Velo del Crepúsculo', cd: '20s', note: 'Ventana enorme de castigo al disiparse; sin humo pierde toda seguridad en línea.' },
      { key: 'E', name: 'Voltereta Shuriken', cd: '16s - 10s', note: 'Su mayor fuente de daño y movilidad; juega detrás de minions para bloquear E1.' },
      { key: 'R', name: 'Ejecución Perfecta', cd: '120s - 80s', note: 'Su R1 es targeteada y predecible; puedes bufferizar R o Q3 en su dirección de llegada.' }
    ]
  },
  {
    enemyId: 'Annie',
    enemyName: 'Annie',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Respeta sus 4 cargas de pasiva y cancela su stun con el retorno de E2 o la animación imparable de tu R.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3139]
    },
    explanation: {
      laning: 'Annie tiene un rango de autoataque muy molesto a nivel 1, así que cede prioridad inicial, farmea con Q al límite de rango y deja que Segundo Aire cure su desgaste. Cada vez que gaste sus 4 acumulaciones de Piromanía en un minion o en una Q fallida, abre un trade agresivo con E + Q3 + W antes de que cargue de nuevo el stun. A nivel 6, mantente sobre el 70% de vida para no morir en Flash + Tibbers + Ignición.',
      midLate: 'En sidelane Annie es muy vulnerable si logras evitar su burst inicial con Arcoescudo Inmortal y Botas de Mercurio o Al Filo de la Cordura. Busca entrar con E desde niebla de guerra cuando no tenga Flash y presiona E2 apenas veas su animación de R para no quedar atrapado en el aura de Tibbers.',
      tips: [
        'Puedes usar R justo cuando Annie lanza Q con stun o Flash+R: la canalización de tu R absorbe el aturdimiento y te reposiciona detrás de ella.',
        'Si te stunea mientras estás en E, tu E2 no limpia el stun instantáneamente, pero sí puedes pulsar E2 justo antes de que impacte su Q para quedar aturdido en un lugar seguro.',
        'Rompe su Escudo Fundido (E) primero con tu W en poke antes de comprometer tu R para evitar recibir daño reflejado innecesario durante el combo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Desintegrar', cd: '4s', note: 'Si la usa para lasthitear sin pasiva cargada, pierde su forma más fiable de stun.' },
      { key: 'W', name: 'Incinerar', cd: '8s', note: 'Cono corto pero instantáneo; no se bloquea detrás de minions cuando tiene stun.' },
      { key: 'E', name: 'Escudo Fundido', cd: '12s - 10s', note: 'Le da velocidad de movimiento para forzar engages y carga gratis de pasiva.' },
      { key: 'R', name: 'Invocar: Tibbers', cd: '130s - 100s', note: 'Instantánea en área; respeta su rango de Flash + R cuando tenga 3 o 4 cargas.' }
    ]
  },
  {
    enemyId: 'Azir',
    enemyName: 'Azir',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Aguanta su presión de niveles 1-4 con Escudo de Doran y castiga cada reposicionamiento de Q con tu E.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8021,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 6333, 3026]
    },
    explanation: {
      laning: 'Azir intentará congelar o empujarte bajo torre desde nivel 1 con sus soldados mientras te pokea al acercarte a farmear. Sobre la Marcha junto a Segundo Aire te permite mantener la barra de vida estable hasta tener botas y Cetro Vampírico. Cuando use su Q para mover los soldados hacia ti, activa E hacia delante o en ángulo lateral para salir de la zona de ataque de la arena y forzarle a gastar su E+Q defensiva.',
      midLate: 'En midgame y sidelane tienes ventaja de 1v1 una vez completas BotRK y Arcoescudo Inmortal porque puedes saltar fuera de su alcance de DPS o atravesar su muro con R. Nunca te quedes peleando dentro de un callejón estrecho donde su R te estampe contra la pared.',
      tips: [
        'Tu R es imparable durante el casteo: si ves que Azir hace Shurima Shuffle (E+Q+R) hacia ti, castea R hacia su espalda para atravesar el muro de soldados sin ser empujado.',
        'Cuando Azir gasta Q, sus soldados quedan anclados; pelea fuera de su radio durante 6-8 segundos para anular casi todo su daño.',
        'No uses E2 demasiado rápido si Azir intenta hacerte insec hacia su torre; puedes usar tu E2 para volver al otro lado del muro si no te stuneó antes.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Arenas Conquistadoras', cd: '14s - 6s', note: 'Ventana clave en early: tras usar Q sus soldados no se mueven durante 12s+.' },
      { key: 'W', name: '¡Levántense!', cd: '10s - 6s', note: 'Controla cuántos soldados tiene activos; sin cargas no puede hacer dash largo.' },
      { key: 'E', name: 'Arenas Movedizas', cd: '22s - 16s', note: 'Su único escape antes de nivel 6; fuerza trades con E+Q3 si lo ves agresivo.' },
      { key: 'R', name: 'División Imperial', cd: '120s - 90s', note: 'No puedes atravesarla con Q3 ni E1, pero sí ignorar el knockback con R bien timeada.' }
    ]
  },
  {
    enemyId: 'Cassiopeia',
    enemyName: 'Cassiopeia',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'Juega alrededor de su Miasma (W), esquiva su Q para negarle la velocidad de movimiento y usa R para evitar su mirada petrificante.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3139, 3033]
    },
    explanation: {
      laning: 'Cassiopeia castiga brutalmente a campeones melee si falla el control de oleada y te golpea su Q en nivel 2-3, pero su maná inicial es muy limitado. En early juega a baitear su Q moviéndote erráticamente y solo compromete tu E cuando falle el veneno o esté gastando maná en limpiar la ola. Si te tira Miasma (W) debajo, recuerda que bloquea tanto tu Q3 como tu E1 y tu R, por lo que debes caminar lateralmente fuera del charco antes de responder.',
      midLate: 'A partir de 2-3 ítems tu burst con E+R+Q3 es letal antes de que pueda derretirte, pero necesitas Cimitarra Mercurial o Recordatorio Mortal si compra Serafín y Rylai. Flanquea desde fuera de visión para obligarla a tirar R a ciegas.',
      tips: [
        'Castea tu E1 desde fuera del rango de su W; si pisa tu modelo con Miasma mientras estás en forma espiritual, NO bloquea el retorno de E2.',
        'Puedes usar Q3 o R hacia atrás o girarte en el último frame cuando lance su R; además, si estás en el dash de R ya iniciado, terminas detrás de ella mirando hacia otro lado.',
        'En niveles 1-4 su barra de maná cae rápido si spamea E; púsale a base con trades cortos de W+Q para obligarla a perder súbditos.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Explosión Nociva', cd: '3.5s', note: 'Si la falla, su E hace daño mínimo y pierde su aceleración para kitearte.' },
      { key: 'W', name: 'Miasma', cd: '24s - 18s', note: 'Te ancla (ground); guarda Q3/R hasta salir del charco o fuerza que la gaste antes.' },
      { key: 'E', name: 'Colmillo Doble', cd: '0.75s', note: 'Sin veneno encima apenas duele y le quema el maná.' },
      { key: 'R', name: 'Mirada Petrificante', cd: '120s - 80s', note: 'Su único peel duro; gira tu cursor hacia atrás justo al escuchar el audio de R.' }
    ]
  },
  {
    enemyId: 'Darius',
    enemyName: 'Darius',
    lane: 'Top',
    difficulty: 4,
    summary: 'Nunca extiendas trades de nivel 1; usa E para entrar dentro del mango de su Q y vuelve con E2 antes de sus 5 cargas de hemorragia.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3033, 3143]
    },
    explanation: {
      laning: 'A nivel 1 Darius te zona del XP si caminas hacia él; empieza con Q para farmear a distancia y deja que empuje hacia tu torre. Entre niveles 3 y 5, puedes ganar trades cortos gracias a tu E: conecta Q3, entra dentro del círculo interior de su Q para negarle la curación y el sangrado, golpea con W+AA y presiona E2 en cuanto llegue a 3 marcas antes de que use Fantasmal. Si te agarra con E sin tener tu E disponible, usa Q3 o R hacia atrás para cortar su persecución.',
      midLate: 'Con BotRK, Arcoescudo Inmortal y Baile de la Muerte lo superas en 1v1 si esquivas el filo exterior de su Q y no le regalas el reseteo de 5 marcas. En sidelane congela cerca de tu tier 2 para que no pueda correrte con Fantasmal por todo el carril.',
      tips: [
        'Cuando Darius levante su hacha para tirar Aprehender (E), puedes reaccionar con R o Q3 para cancelar la distancia y evitar su combo W+Q garantizado.',
        'Usa E1 hacia delante atravesando su modelo cuando cargue Diezmar (Q); el mango no aplica pasiva ni lo cura.',
        'Botas Blindadas o Grebas tempranas con Daga definen el carril; prioriza velocidad de movimiento para salir de su E cuando amague acercarse.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Diezmar', cd: '9s - 5s', note: 'Si la falla o golpeas por dentro del círculo, pierde su mayor curación y burst.' },
      { key: 'W', name: 'Golpe Atroz', cd: '5s', note: 'Ralentiza 90% durante 1s; usa E2 o W para mitigar justo cuando te conecte el golpe.' },
      { key: 'E', name: 'Aprehender', cd: '24s - 14s', note: 'Enfriamiento altísimo en early: cuando la falle, tienes 20 segundos de dominio total.' },
      { key: 'R', name: 'Guillotina Noxiana', cd: '120s - 80s', note: 'Tu W y Arcoescudo no bloquean el daño verdadero, así que corta el trade a 3-4 marcas.' }
    ]
  },
  {
    enemyId: 'Diana',
    enemyName: 'Diana',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Esquiva su Q curvada moviéndote hacia la derecha y gana los trades extendidos tras absorber su escudo con W.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 6333]
    },
    explanation: {
      laning: 'Diana busca pokear con su Q desde nivel 1 y hacer trades rápidos de Q+E+W cuando sube al 3, usando su segundo E para salir o rematar. Esquiva su Q caminando hacia tu derecha (su izquierda) y hacia delante para romper el arco de la medialuna. Cuando salte sobre ti con E sin tener luz lunar o tras gastar su W, responde con Compás Letal en trades largos: Yone gana el duelo sostenido en niveles 2-5 si Coraza Ósea absorbe su burst inicial.',
      midLate: 'Diana escala fuerte en escaramuzas con R en área, pero en 1v1 de sidelane no puede igualar tu robo de vida ni tu DPS sostenido tras BotRK + Arcoescudo Inmortal. Además, puedes escapar de la explosión de su R con tu E2 o atravesarla con tu propia R.',
      tips: [
        'Cuando Diana tire Lluvia de Luna (R) sobre ti, espera medio segundo a que aparezca el círculo en el suelo y castea tu R o E2 para salir antes de la detonación.',
        'Mantente al lado opuesto de los minions tocados por su Q para que no pueda usar un súbdito como puente para acercarse.',
        'Si activa su W (3 esferas), golpea una vez con tu W para romper el escudo y sigue pegando con Q y autoataques.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Impacto Creciente', cd: '8s - 6s', note: 'Sin marcar la Q, si usa E sobre ti queda totalmente sin movilidad.' },
      { key: 'W', name: 'Cascada Pálida', cd: '15s - 13s', note: 'Enfriamiento largo en early; fuerza otro trade antes de que vuelva su escudo.' },
      { key: 'E', name: 'Torrente Lunar', cd: '22s - 14s', note: 'Si la ves gastar E sin marca de Luz Lunar, castígala durante 20 segundos.' },
      { key: 'R', name: 'Lluvia de Luna', cd: '100s - 80s', note: 'Su daño tarda 1s en explotar: sal del centro con E2, Q3 o tu R.' }
    ]
  },
  {
    enemyId: 'Ekko',
    enemyName: 'Ekko',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Castiga su Q cuando limpie minions, corta su pasiva antes del tercer golpe y obliga a gastar su R con tu combo de E.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 6333, 3026]
    },
    explanation: {
      laning: 'A nivel 1 Ekko quiere usar Q para empujar los tres melees y conseguir prioridad de nivel 2, pero si caminas ligeramente al costado de la ola puedes castigarlo con Q + AA en cuanto gaste su Q. Desde nivel 3, cuando salte hacia ti con E, activa W para absorber su combo E+Q y devuélvele el trade con tu propia E; si no logra procear su pasiva de 3 golpes, pierde siempre el intercambio. Ten cuidado con las W tiradas desde niebla de guerra cuando parezca retroceder sin motivo.',
      midLate: 'En sidelane Ekko no puede empatar tu DPS a partir de BotRK: incluso si usa Cronorruptura (R) para curarse, tu E sigue activa o tienes Q3 listo para volver a cerrarle el paso. Oblígalo a quemar R defensivamente en banda para abrir objetivos en el mapa.',
      tips: [
        'Si Ekko desaparece hacia un arbusto o detrás de un muro y regresa agresivo, viene con su W activada: sal de tu posición actual con E1 lateralmente.',
        'Con E2 puedes volver justo después de que Ekko use E+Q para evitar que conecte el tercer hit de su pasiva y gane velocidad de huida.',
        'Vigila siempre su clon de R en peleas largas para no recibir el daño absurdo de Cronorruptura al hacer engage con Q3.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Engranaje Temporal', cd: '9s - 7s', note: 'Si falla la ida y la vuelta en los minions, entra con E mientras no tiene cómo cargar pasiva.' },
      { key: 'W', name: 'Convergencia Paralela', cd: '22s - 14s', note: 'Escucha el audio de lanzamiento; cuando expire el escudo puedes forzar all-in.' },
      { key: 'E', name: 'Salto de Fase', cd: '9s - 7s', note: 'Su herramienta de engage y escape; fuerza trades si la usó para esquivar tu Q3.' },
      { key: 'R', name: 'Cronorruptura', cd: '110s - 50s', note: 'Su CD escala muy bajo al final; busca forzarla primero con E+Q3 sin quemar tu R.' }
    ]
  },
  {
    enemyId: 'Fizz',
    enemyName: 'Fizz',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Niega su nivel 3 congelando cerca de tu torre, absorbe su W con Coraza Ósea y guarda tu E o R para cancelar su Tiburón.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3156, 3091, 6333]
    },
    explanation: {
      laning: 'A nivel 1 Fizz es débil hasta que tiene Q+W+E; zonea el primer rebote de la ola o haz slowpush de 3 oleadas para obligarlo a gastar su E bajo presión. Si salta con Q+AA+W a nivel 3, tu Coraza Ósea y tu W reducen casi todo su burst, permitiéndote perseguirlo con E cuando intente salir o forzarle el Juguetón/Gamberro (E) defensivamente. Nunca gastes Q3 ni R mientras él tenga su E disponible o la esquivará por completo.',
      midLate: 'En sidelane eres muy superior tras completar BotRK + Arcoescudo Inmortal porque no puede matarte de una rotación y muere si queda en rango de tus autoataques. En peleas de equipo, usa tu E para buscar a su backline y ten el dedo listo en R para evadir o cancelar el knockup de su pez.',
      tips: [
        'Si Fizz te pega la R desde larga distancia, puedes activar tu E antes de que salte el tiburón o usar tu R para alejarte del centro antes del knockup.',
        'Cuando Fizz caiga de su E (Juguetón/Gamberro), espera exactamente ese instante para tirar Q3 o R; antes de eso es intargeteable.',
        'A nivel 1-2 pégale con Q cada vez que intente lasthitear con autoataques; si lo dejas al 60% de vida no podrá hacer su combo de nivel 3.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Golpe de Erizo de Mar', cd: '8s - 6s', note: 'Trayectoria fija en línea recta; puedes caminar lateralmente o tirar W al instante.' },
      { key: 'W', name: 'Tridente Piedramar', cd: '7s - 5s', note: 'Reinicia CD si mata un minion; respeta su poke rápido bajo tu torre.' },
      { key: 'E', name: 'Juguetón / Gamberro', cd: '16s - 8s', note: 'Su mayor ventana de castigo en early (16s); apenas caiga sin matarte, all-in con tu E.' },
      { key: 'R', name: 'Carnaza para Tiburones', cd: '100s - 70s', note: 'El pez pequeño apenas hace daño; esquívalo con E1 lateral si lo tira desde lejos.' }
    ]
  },
  {
    enemyId: 'Galio',
    enemyName: 'Galio',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Escala libremente con BotRK + Absorber Vida, baitea su E antes de entrar y cancela su W o R con Q3 y tu definitiva.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3036, 6333]
    },
    explanation: {
      laning: 'Galio intenta empujar la oleada con Q+pasiva y amenazar ganks de su jungla con E+W. Evita pararte dentro de los minions de rango para que no limpie y te haga daño a la vez, y usa tu W para mitigar su Q si no puedes esquivarla. En trades largos con Compás Letal lo destrozas porque su enfriamiento de habilidades es alto y el daño físico/verdadero de Yone atraviesa fácilmente su escudo mágico de pasiva de W.',
      midLate: 'En sidelane Galio no puede sostener un 1v1 contra BotRK + Filo del Infinito; presiónalo constantemente para que si usa Entrada Heroica (R) pierda placas y dos oleadas enteras, o cancélale la canalización con tu Q3/R si la tira frente a ti.',
      tips: [
        'Si Galio canaliza su R a la vista, tienes tiempo de sobra para interrumpirlo con Q3 o tu R antes de que salte.',
        'Cuando cargue su provocación (W), no pegues a ciegas dentro del radio: activa E2 para salir antes de que la suelte y vuelve a presionarlo mientras está en CD.',
        'Si te golpea su Puño de Justicia (E), el dash que hace hacia atrás te da un ángulo facilísimo para predecir dónde va a avanzar y lanzar Q3.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Vientos de Guerra', cd: '12s - 7s', note: 'Tras tirarla en la wave queda sin forma de farmear a distancia durante varios segundos.' },
      { key: 'W', name: 'Escudo de Durand', cd: '18s - 14s', note: 'Reduce mucho daño mágico pero no tanto tu DPS físico y daño verdadero de E2.' },
      { key: 'E', name: 'Puño de Justicia', cd: '11s - 7s', note: 'Esquívala lateralmente con E1; si la falla queda completamente expuesto.' },
      { key: 'R', name: 'Entrada Heroica', cd: '180s - 140s', note: 'Avisa a tus líneas laterales en cuanto desaparezca de visión y toma placas rápido.' }
    ]
  },
  {
    enemyId: 'Hwei',
    enemyName: 'Hwei',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Fuerza su EQ de miedo antes de comprometer R, esquiva su QE en la wave y castiga su inmovilidad absoluta con flancos de E.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3139]
    },
    explanation: {
      laning: 'Hwei intentará empujar sin parar con QE (río de lava) mientras te acosa con QQ o EE cuando intentes lasthitear. Mantente fuera de la oleada para obligarlo a elegir entre pushear o pokearte, sosteniendo la línea con Escudo de Doran y Segundo Aire. Su única herramienta para detenerte cuando entras con E+Q3 es su EQ (miedo en línea recta) o EW (raíz en zona), así que entra en diagonal y guarda tu R para castigar una vez que falle la E.',
      midLate: 'En cuanto tengas Grebas y BotRK, Hwei no puede caminar solo por el carril lateral porque un combo de E+R+Q3 desde fuera de visión lo borra antes de que explote su R. En peleas de equipo flanquea desde un costado para evitar sus zonas de control en pasillos estrechos.',
      tips: [
        'Hwei suele tirar EQ hacia tu línea directa cuando vuelas con Q3; puedes usar Flash en diagonal o lanzar R inmediatamente después de que gaste E.',
        'Su QE tarda en activarse y no te aplica burst instantáneo; puedes caminar por el borde o saltar sobre ella con Q3/E1.',
        'Recuerda que todas sus habilidades de control (EQ, EW, EE) comparten el mismo enfriamiento de E: en cuanto lo veas usar la mano EE para empujarte o farmear, entra sin miedo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sujeto: Desastre (QQ/QW/QE)', cd: '10s - 6s', note: 'Tras tirar QE en la ola, pierde su principal daño de poke inmediato.' },
      { key: 'W', name: 'Sujeto: Serenidad (WQ/WW/WE)', cd: '18s - 14s', note: 'Si usa WE para recuperar maná, carece de escudo (WW) y velocidad (WQ).' },
      { key: 'E', name: 'Sujeto: Tormento (EQ/EW/EE)', cd: '13s - 11s', note: 'Ventana de oro: si gasta cualquier variante de E, queda sin CC durante 12 segundos.' },
      { key: 'R', name: 'Desesperación Espiral', cd: '140s - 100s', note: 'Proyectil de hitbox medio; esquívalo lateralmente con E o sal del área con E2.' }
    ]
  },
  {
    enemyId: 'Irelia',
    enemyName: 'Irelia',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'Respeta sus 4 cargas de pasiva y su Cetro Vampírico; pelea cuando falle la E y usa R para atravesar su definitivo.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3033, 6333, 3143]
    },
    explanation: {
      laning: 'A nivel 1 puedes disputarle el control si aún no carga 4 acumulaciones de pasiva en los tres primeros melees, pero en cuanto tenga stacks completos y minions bajos debes retroceder. Tu ventaja reside en los trades cortos con E+Q3+W cuando no tenga la pasiva cargada o cuando los minions de tu lado estén sanos. Nunca te quedes quieto frente a una oleada con súbditos a poca vida porque usará Q para curarse y esquivar tu Q3 y tu R.',
      midLate: 'En sidelane es un duelo mecánico puro: Recordatorio Mortal corta su curación absurda de BotRK + Q, mientras que Baile de la Muerte evita que te derribe en un solo combo de R+E. Busca entrar con E sobre ella cuando no haya una ola de minions cerca para que no pueda bailar alrededor tuyo.',
      tips: [
        'Castea tu E1 perpendicular a la primera cuchilla de su E (Dúo Impecable) para romper la línea entre ambas marcas y evitar el stun.',
        'Si Irelia te lanza su R, no camines a través del muro de espadas o te desarmará/ralentizará; salta por encima con tu R o usa E2 para escapar.',
        'Cuando mantenga pulsada su W (Danza Desafiante) para mitigar tu burst, guarda tu Q3 y el recast de E2 hasta que suelte la postura.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Embate de Cuchillas', cd: '11s - 7s', note: 'Si por error falla el reset en un minion o te salta sin marca, queda sin movilidad por 9s.' },
      { key: 'W', name: 'Danza Desafiante', cd: '20s - 12s', note: 'Reduce mucho daño físico; usa tu W para golpearla y espera a que baje los brazos para tirar Q3.' },
      { key: 'E', name: 'Dúo Impecable', cd: '16s - 10s', note: 'Si la falla, pierde una marca de Q gratis y su único CC; castígala agresivamente.' },
      { key: 'R', name: 'Filo de la Vanguardia', cd: '125s - 85s', note: 'Su marca te habilita otro reset de Q; rompe su combo con tu E2 o flash lateral.' }
    ]
  },
  {
    enemyId: 'Jax',
    enemyName: 'Jax',
    lane: 'Top',
    difficulty: 5,
    summary: 'Matchup muy duro en Top: usa Q a rango máximo, escapa de su E con Q3 o E2 y jamás pelees a autoataques mientras gire su Contraataque.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3047,
      core: [3153, 6673, 3031],
      situational: [6333, 3143, 3026]
    },
    explanation: {
      laning: 'Jax te castiga desde nivel 1 si se mete en tus arbustos con Contraataque (E). Juega con extrema disciplina de wave: farmea con el límite de tu Q sin entrar en su rango de salto (Q) y permite que la oleada se acerque a tu torre. Solo tradea con tu E cuando Jax haya gastado su Contraataque en la oleada o en un intercambio previo; si salta sobre ti con Q+E, activa W para ganar escudo y usa Q3 o E2 hacia atrás en el momento exacto en que vaya a reactivar el stun.',
      midLate: 'En 1v1 puro de sidelane a 3+ ítems Jax sigue siendo una pesadilla si te quedas intercambiando autoataques, ya que tiene más armadura con su R y menor CD en su E. Tu rol es empujar rápido con Q+W, evitar pelearle sin tu E/R disponibles y forzar peleas de equipo 5v5 donde tu R en área aporta mucho más impacto.',
      tips: [
        'Contraataque bloquea los autoataques y la aplicación de impactos de Q1/Q2 si te pega directo, pero NO bloquea el daño mágico/físico de tu W ni el knockup de tu R.',
        'Puedes usar Q3 hacia atrás o pulsar E2 justo al segundo 1.8 de su E para dejarlo girando en el vacío y volver a entrar cuando la E esté en cooldown.',
        'Si Jax te salta sin activar su E antes, puedes cancelar su combo con Q3 + W + E2 antes de que complete su W potenciada.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Golpe en Salto', cd: '8s - 6s', note: 'Sin Q no puede cerrarte distancia si mantienes tu espaciado con la velocidad de E.' },
      { key: 'W', name: 'Potenciación', cd: '7s - 3s', note: 'Daño mágico pesado en early; respeta el combo Q+AA+W cuando tengas Coraza Ósea en CD.' },
      { key: 'E', name: 'Contraataque', cd: '15s - 9s', note: 'Tu única ventana real de all-in en línea es los 10-12s tras esquivar o sobrevivir a su E.' },
      { key: 'R', name: 'Gran Maestro de Armas', cd: '110s - 90s', note: 'Le otorga muchísima armadura al golpear campeones; no prolongues trades si activa R.' }
    ]
  },
  {
    enemyId: 'Katarina',
    enemyName: 'Katarina',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Castiga cada minion que intente farmear, evita pisar sus dagas del suelo y corta su R al instante con Q3 o tu definitiva.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 6333]
    },
    explanation: {
      laning: 'A nivel 1 tienes dominio absoluto: párate entre ella y los tres melees para que tenga que perder vida o farmear solo con Q. Desde nivel 3, cuando salte hacia una daga en el suelo, pre-apunta tu Q3 o W sobre el círculo donde caerá y castígala con E+autoataques mientras su Shunpo (E) tarda en resetearse por completo. Nunca la dejes empujar y rotar gratis hacia bot; mantén el control de la ola y pide visión en río.',
      midLate: 'En sidelane Katarina no puede hacerte frente ni con ventaja de un ítem si no pisa dos dagas gratis. En teamfights guarda siempre tu Q3 o tu R específicamente para interrumpir su Loto Mortal (R) si intenta entrar sobre tus carries.',
      tips: [
        'Cuando Katarina tira Q sobre ti, la daga siempre cae 350 unidades detrás de tu posición en el momento del impacto: aléjate lateralmente y tira Q3 hacia la daga.',
        'Si inicia su R sobre ti en 1v1, golpéala inmediatamente con Q3 o R para cortar el canalizado antes de que acumule daño.',
        'Si arma build AD con Hoja del Rey Arruinado o Nashor, prioriza Coraza Ósea para absorber su primer E+W+R y devolverle el burst.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Hoja Rebotante', cd: '11s - 7s', note: 'En early tiene cooldown largo; en cuanto la use para farmear, presiona su espacio.' },
      { key: 'W', name: 'Preparación', cd: '15s - 11s', note: 'Si la gasta defensivamente para correr, queda sin daga extra para resetear E.' },
      { key: 'E', name: 'Shunpo', cd: '14s - 8s', note: 'Sin recoger una daga solo recupera parte del CD; castígala si salta sin reset.' },
      { key: 'R', name: 'Loto Mortal', cd: '75s - 45s', note: 'Canalización totalmente interrumpible con Q3 o R de Yone.' }
    ]
  },
  {
    enemyId: 'Leblanc',
    enemyName: 'LeBlanc',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Sobrevive con Segundo Aire y Escudo de Doran, usa W cuando entre con su W y corta sus Cadenas con E2 o R.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8021,
      primary: [9101, 9104, 8299],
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
      laning: 'LeBlanc domina los primeros niveles gracias a su rango, Q+W y la facilidad para asistir ganks con sus cadenas. Juega con Sobre la Marcha y Segundo Aire para sostener cada intercambio; cuando se lance con Distorsión (W) hacia ti, golpéala instantáneamente con tu W para mitigar parte del daño con el escudo y devuélvele Q+AA antes de que vuelva a su marca. Si falla su cadena (E) o gasta su W en la oleada, activa E y persíguela para forzarle el R o sacarla de línea.',
      midLate: 'A partir de BotRK + Al Filo de la Cordura o Arcoescudo Inmortal no puede one-shotear tu barra de vida y puedes amenazarla en rotaciones laterales si logras acertar R sobre su punto de retorno de W. En peleas de equipo mantén visión lateral para que no flanquee con W+R.',
      tips: [
        'Si te acierta Cadenas Etéreas (E) mientras estás en tu E, camina alejándote o usa E2 para romper la correa antes del segundo tick de raíz.',
        'Cuando LeBlanc use W para acercarse a tu rango, muchas veces regresa al punto de origen tras 0.5s: apunta tu Q3 o R hacia su marca si ya gastó sus habilidades.',
        'Fuerza la ola bajo su torre en cuanto recupere maná bajo; LeBlanc sufre muchísimo para lasthitear melees y casters sin gastar W.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sello de Malicia', cd: '6s', note: 'Necesita detonarlo con W o E para doler de verdad; respeta el combo Q+W.' },
      { key: 'W', name: 'Distorsión', cd: '18s - 10s', note: 'Ventana enorme en early (18s): tras usarla en wave o fallar el golpe, all-in con E.' },
      { key: 'E', name: 'Cadenas Etéreas', cd: '14s - 11s', note: 'Juega detrás de los minions melees para que no conecte la raíz de seguimiento.' },
      { key: 'R', name: 'Mímica', cd: '50s - 30s', note: 'Cooldown muy corto; no asumas que no tiene doble dash tras volver a línea.' }
    ]
  },
  {
    enemyId: 'Lissandra',
    enemyName: 'Lissandra',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Evita su Q atravesando minions, fuerza su W con tu E y cancela el stun de su R con la animación imparable de tu definitiva.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3139, 3091, 3156]
    },
    explanation: {
      laning: 'Lissandra no tiene daño para matarte sola en línea, pero es uno de los mejores setups de gank del juego y castiga si entras descuidadamente bajo su torre. No te pares directamente detrás de tus súbditos para no recibir el cono extendido de su Q, y mantén la oleada en el centro si desconoces dónde está el jungla enemigo. Cuando active su W para detener tu E+Q3, no entres en pánico: sigue pegando con Q y autoataques tras el root porque se queda sin cooldowns.',
      midLate: 'En sidelane la vences con facilidad al tener BotRK + Arcoescudo Inmortal y Cimitarra Mercurial (o Botas de Mercurio si el equipo enemigo tiene mucho CC), obligándola a usar su R sobre sí misma para sobrevivir. En teamfights intenta flanquear después de que gaste su combo de iniciación.',
      tips: [
        'Si ves a Lissandra avanzar hacia ti para tirarte su R definitiva, presiona tu R hacia ella: tu dash imparable continúa mientras quedas aturdido y reduces todo su tiempo de seguimiento.',
        'Puedes pulsar E2 justo antes de quedar enraizado por su W para regresar a tu cuerpo aunque estés inmovilizado.',
        'Si te pushea y desaparece por río con su E sobre muros, avisa inmediatamente a tus líneas laterales y castiga llevándote placas.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Fragmento de Hielo', cd: '8s - 4s', note: 'El cono se abre detrás del primer objetivo; muévete en ángulo lateral respecto a los minions.' },
      { key: 'W', name: 'Anillo de Escarcha', cd: '12s - 8s', note: 'Fuerza su W con un simple amague de E + Q3 y vuelve a entrar antes de que vuelva.' },
      { key: 'E', name: 'Camino Glacial', cd: '24s - 12s', note: 'Enfriamiento larguísimo en early; si la gasta agresiva o en wave, persíguela todo el carril.' },
      { key: 'R', name: 'Tumba Congelada', cd: '120s - 80s', note: 'Puede usarse defensiva u ofensivamente; Cimitarra Mercurial elimina por completo su amenaza.' }
    ]
  },
  {
    enemyId: 'Lux',
    enemyName: 'Lux',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Esquiva su Q con tu E en diagonal, absorbe su E con Segundo Aire y castiga su inmovilidad en cada ventana.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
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
      laning: 'Lux intentará desgastarte con su E desde nivel 1 mientras evita que toques los súbditos. Empieza con Escudo de Doran + Segundo Aire, aléjate de la oleada para que su E no limpie y te golpee a la vez, y carga Q2 en los minions. En cuanto use su Q o falle su E, activa tu E en ángulo lateral para cerrarle el paso, conectar Q3 + W + autoataques y forzarle la Barrera o el Destello.',
      midLate: 'En cuanto completas BotRK + Grebas, Lux no puede ni acercarse a limpiar una ola lateral si estás fuera de visión porque la alcanzas con E+R desde dos pantallas de distancia. Si te atrapa con Q a media distancia, utiliza el casteo imparable de tu R para saltar encima de ella mientras dura el root.',
      tips: [
        'Activa tu E hacia un lado y corre en diagonal: casi todas las Lux tiran Q en línea recta hacia tu Q3.',
        'Si te acierta la Q mientras estás en tu E, puedes presionar E2 para volver atrás y dejar que su R falle en el aire si la lanzó hacia tu antiguo cuerpo.',
        'Usa tu W para mitigar su combo E + pasiva si te ves obligado a farmear un cañón bajo presión.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Hechizo Luminoso', cd: '11s - 9s', note: 'Si la falla, tienes 10 segundos para correrla de torre a torre con tu E.' },
      { key: 'W', name: 'Barrera Prismática', cd: '14s - 10s', note: 'Doble escudo en regreso; asegúrate de rematar el trade con E2 tras rompérselo.' },
      { key: 'E', name: 'Singularidad Brillante', cd: '10s - 8s', note: 'No la dejes golpear a ti y a los casters a la vez; posiciónate al costado.' },
      { key: 'R', name: 'Chispa Final', cd: '60s - 40s', note: 'Cooldown bajísimo para limpiar waves; no respaldes con poca vida bajo torre sin visión.' }
    ]
  },
  {
    enemyId: 'Malzahar',
    enemyName: 'Malzahar',
    lane: 'Mid',
    difficulty: 2,
    summary: 'Rompe su escudo pasivo con W o Q antes de hacer all-in, limpia sus bichos con Q+W y anula su R con Cimitarra o anticipando con tu R.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3139, 3091, 6333]
    },
    explanation: {
      laning: 'En niveles 1-5 Malzahar es extremadamente frágil si rompes su pasiva antes de entrar: usa el enorme alcance de tu W para quitarle el escudo y matar sus Voidlings de un solo golpe apenas los invoque. Esto lo deja sin push y lo obliga a usar maná de más. A nivel 6, mantén la oleada en el medio para que no pueda tirarte R gratis bajo su torre esperando a su jungla.',
      midLate: 'Con un Fajín de Mercurio (camino a Cimitarra Mercurial) tras tu primer ítem o BotRK, Malzahar queda completamente inútil en sidelane frente a ti: rompes su R al instante y lo matas en dos segundos. Presiona sidelane sin miedo y fuerza su Teleport.',
      tips: [
        'Si Malzahar te tira R justo cuando estás terminando el casteo de tu R o Q3, el golpe lo interrumpe al instante porque su R es canalizada.',
        'No hagas all-in con R si todavía tiene su escudo de pasiva activo o absorberá por completo el knockup y el 90% del daño inicial.',
        'Golpea sus Voidlings apenas salgan con Q o W: sin ellos su Visiones Maléficas tarda muchísimo en limpiar la oleada.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Llamada del Vacío', cd: '6s', note: 'Silencio horizontal; camina hacia delante o hacia atrás al ver los portales paralelos.' },
      { key: 'W', name: 'Enjambre del Vacío', cd: '8s', note: 'Limpia los bichos al instante con W o Q1 para cortarle el pusheo y el daño.' },
      { key: 'E', name: 'Visiones Maléficas', cd: '15s - 7s', note: 'No te acerques a minions infectados a punto de morir para no heredar la E.' },
      { key: 'R', name: 'Tenaza Infernal', cd: '140s - 80s', note: 'Compra Fajín de Mercurio en midgame si juega con su jungla pegado.' }
    ]
  },
  {
    enemyId: 'Orianna',
    enemyName: 'Orianna',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Sostén su poke temprano con Sobre la Marcha y Segundo Aire, baitea el movimiento de la bola y castiga su fragilidad con E+Q3.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8021,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 6333]
    },
    explanation: {
      laning: 'Orianna abusa de niveles 1-3 con autoataques potenciados por su pasiva y el alcance de su Q+W sobre los súbditos. Sobre la Marcha + Escudo de Doran + Segundo Aire te garantizan llegar sano a nivel 4-5 y a tus primeras botas. Cuando veas que mueve la bola hacia adelante para pokear o farmear, activa E en ángulo lateral para esquivar la W, golpearla con Q3 + W + AA y volver antes de que recupere el combo.',
      midLate: 'A partir de Grebas y BotRK Orianna no puede sostener un carril lateral frente a ti sin exponerse a morir en un engage de E+R desde fuera de visión. En peleas de equipo evita entrar con R justo sobre su tanque que lleva la bola encima para no comerte una Onda de Choque de 4 personas.',
      tips: [
        'Si Orianna tira su R cuando estás en forma de E, tu retorno con E2 no cancela la animación una vez te agarró, pero sí puedes salir del centro con R o Flash.',
        'Cuando la bola está lejos de ella en la ola, Orianna no tiene el escudo ni la armadura extra de su E pasiva encima: ese es el instante ideal para castigarla.',
        'Carga Sobre la Marcha en minions antes de activar E para entrar más rápido y salir antes de que pueda devolverte autoataques.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Orden: Atacar', cd: '6s - 3s', note: 'Rango fijo; si la tira al máximo alcance, acércate por el flanco contrario a la bola.' },
      { key: 'W', name: 'Orden: Disonancia', cd: '7s', note: 'Tras tirarla pierde su velocidad para kitearte y su mayor burst temprano.' },
      { key: 'E', name: 'Orden: Proteger', cd: '9s', note: 'Mueve la bola hacia atrás y da escudo; remata con la marca de E2 tras bajarlo.' },
      { key: 'R', name: 'Orden: Onda de Choque', cd: '110s - 80s', note: 'Observa dónde está la bola en todo momento antes de lanzar tu E+Q3.' }
    ]
  },
  {
    enemyId: 'Pantheon',
    enemyName: 'Pantheon',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'Respeta su nivel 1-3 y sus 5 cargas de pasiva; usa R o E2 contra su W y escálalo por completo tras BotRK.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3026, 3143]
    },
    explanation: {
      laning: 'Pantheon es uno de los campeones más agresivos de niveles 1 a 5: nunca intercambies a melé cuando tenga 4-5 cargas de pasiva o su W potenciada te borrará media vida con Coraza Ósea rota. Cede los primeros minions, farmea al máximo alcance de Q y deja que la ola rebote hacia tu torre. A partir de nivel 6 tu definitiva cambia el carril porque puedes cancelar la distancia de su W o atravesar su escudo E con R/Q3 y derrotarlo en peleas largas.',
      midLate: 'En sidelane tras BotRK + Arcoescudo Inmortal lo superas ampliamente en 1v1 porque su daño cae en seco después de su primera rotación y no puede detener tu robo de vida. Controla siempre su desaparición en el mapa para pingear su Gran Descarga Estelar (R) hacia bot o top.',
      tips: [
        'Cuando Pantheon active su E (Égida de Asalto), deja de gastar tu burst frontal y camina detrás de su modelo o usa tu Q3/R para golpearle por la espalda.',
        'Si Pantheon salta con W sobre ti mientras estás en E, puedes pulsar E2 antes del impacto o bufferizar tu R para reposicionarte detrás de él al terminar el stun.',
        'Cuando su Q sea lanzada (de rango largo), tiene el doble de enfriamiento que su Q tap; castígale inmediatamente si la falla a distancia.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Lanza Cometa', cd: '11s - 8s', note: 'Si hace tap frente a ti es cada ~4-5s; respeta su poke cuando intentes lasthitear.' },
      { key: 'W', name: 'Salto con Escudo', cd: '13s - 9s', note: 'Stun targeteado; respeta el rango cuando tenga pasiva cargada y jungla cerca.' },
      { key: 'E', name: 'Égida de Asalto', cd: '22s - 16s', note: 'Enfriamiento altísimo: cuando la gaste, persíguelo todo el carril durante 18s.' },
      { key: 'R', name: 'Gran Descarga Estelar', cd: '180s - 150s', note: 'En cuanto desaparezca de línea, pushea rápido para tirarle placas y avisar al equipo.' }
    ]
  },
  {
    enemyId: 'Qiyana',
    enemyName: 'Qiyana',
    lane: 'Mid',
    difficulty: 3,
    summary: 'No pelees cerca de muros a nivel 6, castiga sus cooldowns con Coraza Ósea y gana los trades prolongados con Compás Letal.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3026, 3143]
    },
    explanation: {
      laning: 'A niveles 1 y 2 tienes ventaja total antes de que Qiyana desbloquee su combo completo Q+W+Q+E; zonea el CS y desgástala con Q+W. A nivel 3-5 respeta su burst con elemento de hielo o tierra si tienes menos del 65% de vida, dejando que Coraza Ósea absorba su primer E+Q. En cuanto use su Q doble y quede invisible en el arbusto de su W de hierba, barra la zona con tu W para obtener escudo y revelar con el golpe dónde está parada.',
      midLate: 'En sidelane la vences claramente al tener BotRK + Arcoescudo Inmortal porque no logra matarte de una rotación y muere si queda en rango de tus autoataques. En peleas de equipo de río o jungla vigila siempre no pararte pegado a las paredes frente a su R.',
      tips: [
        'En el centro del carril de Mid su R es mucho menos peligrosa que en los laterales: lucha en el medio de la línea.',
        'Cuando Qiyana salte con E hacia ti en línea recta, puedes tirar Q3 o R hacia detrás de tu modelo porque siempre termina atravesándote.',
        'Si se esconde en el pasto de su elemento verde, tu W golpea todo el rectángulo y te da escudo gratis mientras esperas que salga.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Filo de Ixtal', cd: '7s', note: 'Sin elemento cargado o tras lanzar doble Q queda vulnerable a trades largos.' },
      { key: 'W', name: 'Escultora de Tierras', cd: '7s', note: 'Su salto corto para cambiar elemento y resetear Q; castiga si lo usó para farmear.' },
      { key: 'E', name: 'Osadía', cd: '11s - 7s', note: 'Dash fijo hacia el objetivo; muy fácil de castigar con W + Q3.' },
      { key: 'R', name: 'Talento Supremo', cd: '120s', note: 'Evita muros y la zona del río alrededor de objetivos; flanquea antes de que ella lo haga.' }
    ]
  },
  {
    enemyId: 'Renekton',
    enemyName: 'Renekton',
    lane: 'Mid / Top',
    difficulty: 5,
    summary: 'Matchup muy hostil: cede prioridad con 50 de furia, mantén distancia con Q y usa R o E2 para mitigar su combo de W.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3047,
      core: [3153, 6673, 3031],
      situational: [6333, 3033, 3143]
    },
    explanation: {
      laning: 'Renekton rompe tu escudo de W al instante con su W potenciada de 50 de furia y gana todos los trades cortos de E+W+Q+E hacia atrás. A nivel 1 todavía puedes disputarle el espacio si no tiene furia, pero desde nivel 3 debes respetar el rango de su E1 a través de los minions y esperar a que gaste furia en Q sobre la oleada. Solo responde con E+Q3 cuando haya quemado su W en un súbdito o esté completamente en enfriamiento tras hacer su rotación.',
      midLate: 'Con BotRK + Botas Blindadas + Recordatorio Mortal o Baile de la Muerte puedes superarlo en sidelane a partir de 2-3 ítems si logras sobrevivir a su primer combo de W+R y extender la pelea con Compás Letal. En teamfights tu impacto con E+R supera con creces al suyo mientras no seas el primer objetivo de su flash+W.',
      tips: [
        'NO actives tu W justo antes de que Renekton conecte su W con 50+ de furia: la W de Renekton destruye primero todos los escudos antes de hacer daño.',
        'Si ves a Renekton cargar E1 hacia ti con furia roja, usa Q3 hacia atrás o bufferiza tu R para evitar quedar a merced de su combo.',
        'En cuanto use su doble E y su W quede en cooldown (~16s en early), entra con tu E antes de que escape hacia su torre.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Sacrificio de los Mansos', cd: '7s', note: 'Cuando la gasta para curarse en los minions, pierde su furia y daño de trade.' },
      { key: 'W', name: 'Depredador Implacable', cd: '16s - 10s', note: 'Ventana principal: sin su W tienes 14 segundos para ganarle cualquier trade extendido.' },
      { key: 'E', name: 'Cortar y Trocear', cd: '16s - 12s', note: 'No te pares en línea recta detrás de minions bajos para no regalarle un E1 gratis.' },
      { key: 'R', name: 'Dominus', cd: '120s - 80s', note: 'Le da mucha vida y furia por segundo; retrocede con E2 si la activa al inicio.' }
    ]
  },
  {
    enemyId: 'Riven',
    enemyName: 'Riven',
    lane: 'Mid / Top',
    difficulty: 4,
    summary: 'Respeta su combo de nivel 1-3 con Ignición, castiga sus enfriamientos largos con E cuando gaste Q3 y ármate Botas Blindadas si es necesario.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3143, 3026]
    },
    explanation: {
      laning: 'A nivel 1 Riven suele esperar en el arbusto para forzarte pelea con triple Q + autoataques; mantén distancia y farmea con el límite de tu Q hasta nivel 3. Tu clave en línea es usar tu E cuando Riven haya gastado sus tres cargas de Q para pushear o acercarse, ya que sus enfriamientos iniciales son largos y sin cargas de pasiva pierde frente a Compás Letal. A nivel 6 ten mucho cuidado con su Flash + R2 si bajas del 55% de vida.',
      midLate: 'El duelo en sidelane se vuelve muy jugable con BotRK + Arcoescudo Inmortal + Baile de la Muerte, porque sobrevives a su rotación de stun+W+R2 y la derrites mientras sus habilidades están en cooldown. Evita gastar tu Q3 hacia ella si aún tiene E+Q para esquivar lateralmente.',
      tips: [
        'Cuando Riven use su Q3 saltando hacia ti, puedes cancelarle el knockup con tu propia Q3 (tienes mayor prioridad/rango si la sueltas antes) o atravesarla con tu R.',
        'Mantén el ojo en el tiempo de su Q extendida: si tarda entre Q1 y Q2 para resetear el cooldown, ataca en ese hueco antes de que complete su rotación.',
        'Puedes usar E2 justo cuando escuches el ruido de su R2 (Corte del Viento) para esquivar el proyectil en cono.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Alas Rotas', cd: '13s', note: 'Empieza a contar desde la primera Q: si la usa toda rápido, tiene 8-10s sin daño.' },
      { key: 'W', name: 'Estallido de Ki', cd: '11s - 7s', note: 'Stun instantáneo de área corta; activa W justo antes de entrar a su rango.' },
      { key: 'E', name: 'Valor', cd: '10s - 6s', note: 'Escudo + dash corto; espera a que expire el escudo antes de soltar tu E2 o Q3.' },
      { key: 'R', name: 'Hoja del Exiliado', cd: '120s - 60s', note: 'Guarda E2 o Flash para esquivar la onda de ejecución (R2).' }
    ]
  },
  {
    enemyId: 'Sylas',
    enemyName: 'Sylas',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Esquiva su E2 lateralmente detrás de minions, corta su curación de W con Recordatorio Mortal y gánale los trades largos con Compás Letal.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3033, 3091, 6333]
    },
    explanation: {
      laning: 'Sylas tiene un nivel 3-5 muy explosivo si te conecta su E2 y te golpea con todas sus cargas de pasiva mientras Coraza Ósea está en CD. Juega detrás de los súbditos para bloquear su cadena E2 y castígalo desde nivel 1 si intenta acercarse a farmear. Si falla su E2, extiende el intercambio con tu E y Compás Letal: una vez que gasta su W de curación, no tiene DPS para competir contigo en trades largos.',
      midLate: 'En sidelane compras BotRK + Recordatorio Mortal (o Llamado del Verdugo temprano si se está curando demasiado) y lo destruyes en cualquier 1v1 porque tu daño sostenido supera por mucho su curación. Recuerda que cuando te roba tu R tiene un engage potente en teamfight, así que posiciona tus flancos antes que él.',
      tips: [
        'Si Sylas te conecta E2, puedes bufferizar tu R o Q3 para cancelar la animación al momento en que llegue a tu cuerpo.',
        'Tu R que él te roba escala con AD/AP híbrido y es igual de telegrafiada: guárdate E1 lateral o tu propia R para salir de su rectángulo.',
        'Compra Llamado del Verdugo (800g) tras Grebas/BotRK si Sylas maxea W y está ganando trades cortos.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Azote de Cadenas', cd: '11s - 7s', note: 'La segunda explosión hace el daño gordo; sal del cruce en el suelo caminando lateral.' },
      { key: 'W', name: 'Matarreyes', cd: '12s - 6s', note: 'Curación masiva si está bajo de vida; no te confíes en duelos al 30% sin corta-curas.' },
      { key: 'E', name: 'Fuga / Rapto', cd: '13s - 9s', note: 'Ventana crítica: si falla su E2 contra un minion o contra tu E, all-in inmediato.' },
      { key: 'R', name: 'Usurpación', cd: '80s - 40s', note: 'Puede robarte la R de Yone; en escaramuzas no se agrupen en línea recta.' }
    ]
  },
  {
    enemyId: 'Syndra',
    enemyName: 'Syndra',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Sostén su desgaste temprano con Sobre la Marcha y Segundo Aire, baitea su E antes de entrar y bórrala en sidelane.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8021,
      primary: [9101, 9104, 8299],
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
      laning: 'Syndra puede cancelar tu Q3 y tu E1 al instante con su Dispersar a los Débiles (E), convirtiendo las entradas frontales en suicidio si no baiteas ese enfriamiento primero. En niveles 1-5 prioriza Sobre la Marcha + Segundo Aire + Escudo de Doran para no caer debajo del 60% de vida y carga Q2 en minions. Amaga entrar con E en diagonal para obligarla a gastar su E de pánico y utiliza los 14 segundos de ventana para amenazarla con R o forzarle Flash.',
      midLate: 'En sidelane Syndra no tiene movilidad ni aguante ante un Yone con BotRK + Arcoescudo Inmortal: en cuanto salga de su torre para recoger una oleada, flanquea desde un ángulo lateral donde no pueda alinear una esfera contra ti.',
      tips: [
        'Si Syndra lanza su Q+E justo cuando presionas tu R, el casteo imparable de tu definitiva atraviesa el empujón y el stun para aparecer detrás de ella.',
        'No corras en línea recta hacia una esfera suya en el suelo; camina en diagonal con tu E1 para quedar fuera del ángulo de empuje.',
        'Cuando tenga 100+ astillas de pasiva respeta el umbral de ejecución de su R (15% vida máxima) usando W o Arcoescudo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Esfera Oscura', cd: '7s', note: 'Esquívala haciendo pasos laterales cada vez que vayas a rematar un minion.' },
      { key: 'W', name: 'Fuerza de Voluntad', cd: '12s - 8s', note: 'Slow fuerte para garantizar su Q; si la usa en wave, queda sin herramienta de kiting.' },
      { key: 'E', name: 'Dispersar a los Débiles', cd: '17s', note: 'Cooldown enorme en early (17s): en cuanto la falle, persíguela con E+Q3 sin dudar.' },
      { key: 'R', name: 'Poder Desatado', cd: '120s - 80s', note: 'Activa tu W o compra Al Filo de la Cordura/Fauces para sobrevivir al burst.' }
    ]
  },
  {
    enemyId: 'Talon',
    enemyName: 'Talon',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Evita la vuelta de su W a nivel 2 para que no procee su pasiva, castiga su push y domínalo en sidelane.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3026, 3143]
    },
    explanation: {
      laning: 'El único peligro real de Talon en fase de líneas es su pico de nivel 2 con W1+W2+Q+Ignición (pasiva de sangrado) y su capacidad para limpiar rápido y rotar por muros. A nivel 1 evita recibir la vuelta de Rastrillar (W) caminando hacia un costado o hacia adelante en cuanto lance las cuchillas. En cuanto gaste su W para limpiar los casters, activa E y pelea porque gana cualquier intercambio largo con Compás Letal mientras Coraza Ósea esté lista.',
      midLate: 'Talon no puede igualarte en 1v1 en ningún punto tras primer ítem si no va absurdamente fedeado: usa tu W en área para dañarlo y ganar escudo cuando entre en invisibilidad con su R. Controla el río con wards profundos para que no regale kills en bot.',
      tips: [
        'Si Talon activa su R y desaparece, barra alrededor tuyo con W + Q3: igual golpeas el área y ganas el escudo para sobrevivir a su salida.',
        'Cuando Talon use su Q a rango para saltar sobre ti, siempre aterriza frente a tu modelo; es un blanco garantizado para tu Q3 o tu R.',
        'No lo sigas a ciegas por la jungla cuando salte un muro con su E; castígale llevando la oleada a su torre para hacerle perder XP y placas.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Diplomacia Noxiana', cd: '8s - 6s', note: 'A melé hace golpe crítico; mantén un poco de rango en trades cortos.' },
      { key: 'W', name: 'Rastrillar', cd: '9s - 7s', note: 'Si solo te toca de ida, nunca puede activar su sangrado sin usar R; entra tras su W.' },
      { key: 'E', name: 'Senda del Asesino', cd: '2s', note: 'Enfriamiento por muro de 160s-60s; anota qué muros del carril ya quemó al escapar.' },
      { key: 'R', name: 'Asalto de Sombra', cd: '100s - 60s', note: 'Le da invisibilidad y velocidad; guarda tu W para mitigar el primer impacto.' }
    ]
  },
  {
    enemyId: 'Vex',
    enemyName: 'Vex',
    lane: 'Mid',
    difficulty: 4,
    summary: 'Respeta su barra roja de pasiva (miedo) cuando tengas Q3/E disponibles, absorbe su poke con Segundo Aire y castiga cada vez que gaste el fear en la ola.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 3139]
    },
    explanation: {
      laning: 'Vex está diseñada para castigar campeones con dashes: cada vez que uses Q3, E1 o R cerca de ella aplicas la marca de Penumbra y reduces el enfriamiento de su Miedo. En niveles 1-5 sostente con Escudo de Doran + Segundo Aire y juega pasivo mientras su barra roja (Condena) esté llena. En cuanto la obligues a gastar el miedo para farmear o falle su E/Q, abre inmediatamente un trade largo con E1 + Q3 + W antes de que cargue la pasiva otra vez.',
      midLate: 'A partir de BotRK + Al Filo de la Cordura o Arcoescudo Inmortal la superas en sidelane siempre que no entres de cara con su miedo cargado. Si Vex te acierta su R en midgame, prepara tu Q3 o R hacia atrás para recibirla bajo tu torre o cancelarle el seguimiento en cuanto aterrice.',
      tips: [
        'Cada dash tuyo (E1, Q3, R) reduce el enfriamiento de su pasiva; no hagas dashes innecesarios en vacío frente a ella cuando le falten pocos segundos para el miedo.',
        'Puedes usar tu R justo cuando veas a Vex activar su W (escudo + miedo): tu animación imparable absorbe el miedo y apareces detrás de ella sin su principal defensa.',
        'Si Vex te conecta su R2 y vuela hacia ti, pulsa E2 justo antes de que impacte para arrastrarla lejos de su equipo.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Proyectil Mistral', cd: '8s - 4s', note: 'Empieza lento y acelera; esquívala lateralmente en el primer tramo.' },
      { key: 'W', name: 'Espacio Personal', cd: '16s - 12s', note: 'Su escudo anti-melee: baitea que la gaste con un amague de E antes de soltar tu R.' },
      { key: 'E', name: 'Penumbra Creciente', cd: '13s', note: 'Aplica marca de Penumbra en área y suele activar su Miedo (pasiva); si la gasta en la wave, es tu ventana de all-in.' },
      { key: 'R', name: 'Oleada de Sombras', cd: '140s - 100s', note: 'Esquiva el proyectil lateralmente con E; si falla no tiene reseteos en teamfight.' }
    ]
  },
  {
    enemyId: 'Viktor',
    enemyName: 'Viktor',
    lane: 'Mid',
    difficulty: 3,
    summary: 'Sostén su acoso temprano con Sobre la Marcha y Segundo Aire, entra en diagonal para evitar su W y atrópello desde nivel 6.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8021,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1054, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3091, 3156, 6333]
    },
    explanation: {
      laning: 'Viktor te castiga fuerte de niveles 1 a 4 con Q + escudo + Aery/Cometa y el láser E imposible de bloquear cuando intentas golpear un súbdito. Empieza con Escudo de Doran, Sobre la Marcha y Segundo Aire para aguantar su desgaste hasta tus Grebas y Cetro Vampírico. Cuando use su E para limpiar la ola o falle el alcance de su Q, activa E en diagonal para forzar su Campo Gravitatorio (W) y castigarlo en trades repetidos.',
      midLate: 'En cuanto completes BotRK y Arcoescudo Inmortal, Viktor no puede caminar solo por el carril lateral sin morir de un combo de E+R+Q3, ya que carece de movilidad real. En peleas de equipo flanquea desde un costado para borrarlo antes de que coloque su R y su W en los cuellos de botella.',
      tips: [
        'Si Viktor pone su Campo Gravitatorio (W) debajo de tus pies cuando entras con E, sigue golpeando hasta 2 acumulaciones y pulsa E2 justo antes de quedar stuneado en la tercera.',
        'Su R (Tormenta del Caos) interrumpe canalizaciones en el primer tick, pero no detiene tu dash de R si ya lo empezaste.',
        'Mantente en el lado opuesto de los minions casters para que Viktor no pueda hacer waveclear y pokearte con un solo láser (E).'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Transferencia de Potencia', cd: '9s - 5s', note: 'Le da escudo y movimiento tras mejorarla; usa W para igualar el trade corto.' },
      { key: 'W', name: 'Campo Gravitatorio', cd: '17s - 13s', note: 'Su única defensa contra tu all-in: si la gasta sin atraparte, persíguelo con todo.' },
      { key: 'E', name: 'Rayo Hextech', cd: '12s - 8s', note: 'En cuanto la tire sobre los súbditos, abre la ventana para acercarte con E.' },
      { key: 'R', name: 'Tormenta del Caos', cd: '120s - 80s', note: 'Daño sostenido en área; sal de la nube rápidamente con E2 o Q3 tras matarlo.' }
    ]
  },
  {
    enemyId: 'Vladimir',
    enemyName: 'Vladimir',
    lane: 'Mid / Top',
    difficulty: 2,
    summary: 'Castiga el enfriamiento altísimo de su Charco (W), fuerza trades largos con Compás Letal y córtele la curación con Recordatorio Mortal.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8444, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [3033, 3091, 6333]
    },
    explanation: {
      laning: 'Vladimir es muy débil de niveles 1 a 5 frente al DPS continuo de Yone: nunca le regales gratis su Q roja potenciada (Transfusión Carmesí); retrocede dos segundos cuando su barra llegue a rojo y vuelve a presionarlo apenas se descargue en un minion. Fuerza su Charco de Sangre (W) usando E + Q3 sin gastar tu R; en cuanto salga del charco tienes casi medio minuto para dominarlo o matarlo en el siguiente ciclo de E.',
      midLate: 'En sidelane tienes la ventaja clara con BotRK + Recordatorio Mortal (o Llamado del Verdugo temprano si llega a 2 ítems igualado), ya que su burst no logra derribarte a través de Arcoescudo Inmortal. Sin embargo, respeta su escalado en teamfights de 35 minutos si tiene Fantasmal + Destello para entrar a tu backline.',
      tips: [
        'Guarda tu R para después de que Vladimir haya gastado su Charco (W), o usa E+Q3 únicamente para baitearlo primero.',
        'Cuando cargue su E (Mareas de Sangre) detrás de minions, quédate cubierto detrás de un súbdito melee sano para bloquear todo el daño de los proyectiles.',
        'Si Vladimir activa R sobre ti mientras estás peleando, tu W + Arcoescudo absorben muy bien el estallido tardío de Hemoplaga tras 4 segundos.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Transfusión', cd: '9s - 4.6s', note: 'Respeta exclusivamente la barra roja (Q3); en cuanto expire, all-in inmediato.' },
      { key: 'W', name: 'Charco de Sangre', cd: '28s - 16s', note: 'Cooldown brutal en early (28s) y le cuesta 20% de su vida actual; castígale sin piedad al salir.' },
      { key: 'E', name: 'Mareas de Sangre', cd: '13s - 5s', note: 'Bloquéala detrás de minions o fuerza su E para que pierda vida gratis.' },
      { key: 'R', name: 'Hemoplaga', cd: '120s', note: 'Amplifica el daño que recibes un 10% y explota a los 4s; sal con E2 antes de que cure.' }
    ]
  },
  {
    enemyId: 'Yasuo',
    enemyName: 'Yasuo',
    lane: 'Mid / Top',
    difficulty: 3,
    summary: 'Matchup de habilidad pura: rompe su escudo pasivo con tu W antes de tradear, usa tu E para cortar su movilidad en oleadas y castiga si falla Q3.',
    spells: ['SummonerFlash', 'SummonerTeleport'],
    runes: {
      primaryTree: 8000,
      keystone: 8008,
      primary: [9101, 9104, 8299],
      secondaryTree: 8400,
      secondary: [8473, 8451],
      shards: ['Velocidad de Ataque', 'Fuerza Adaptable', 'Vida Progresiva']
    },
    items: {
      start: [1055, 2003],
      boots: 3006,
      core: [3153, 6673, 3031],
      situational: [6333, 3033, 3143]
    },
    explanation: {
      laning: 'A niveles 1-2 Yasuo tiene ligera ventaja si pelea dentro de su propia oleada y esquiva tus Q con su E, así que empieza rompiendo su escudo pasivo con Q al límite de rango o con tu W a nivel 2 antes de comprometer trades largos. No actives tu E para perseguirlo dentro de una ola llena de minions aliados porque usará tu propia oleada para kitar tu E y dejarte sin daño al volver. A nivel 6, quien conecta primero un derribo o fuerza la R defensiva del rival gana el carril.',
      midLate: 'En sidelane sin oleadas de por medio Yone suele tener una ligera ventaja gracias al daño verdadero de la E2 y al escudo garantizado de la W, mientras que Yasuo necesita minions para reposicionarse. Con BotRK + Arcoescudo Inmortal + Baile de la Muerte o Presagio de Randuin puedes ganarle todos los duelos directos.',
      tips: [
        'Tu W es una habilidad instantánea en cono, por lo que su Muro de Viento (W) NO la bloquea y te sirve gratis para romper su pasiva y ganar escudo; además tu R tampoco se bloquea con su muro, pero el proyectil de viento de tu Q3 SÍ es bloqueado.',
        'Puedes castear tu R hacia atrás o hacia él justo cuando Yasuo te lance su tornado (Q3) para absorber el knockup con tu animación imparable y evitar su R.',
        'Si Yasuo te ultea mientras estás en tu E, recuerda que tienes margen para sobrevivir con Arcoescudo + W apenas bajes del aire si mantuviste tu salud alta.'
      ]
    },
    enemyCooldowns: [
      { key: 'Q', name: 'Tempestad de Acero', cd: '4s - 1.33s', note: 'Esquiva su tornado lateralmente con E1; si lo falla pierde su única forma de tirarte R.' },
      { key: 'W', name: 'Muro de Viento', cd: '25s - 17s', note: 'Bloquea el viento de tu Q3, pero no tu cuerpo en Q3 ni tu W ni tu R.' },
      { key: 'E', name: 'Hoja Arrastrada', cd: '0.5s', note: 'Cooldown por objetivo de 10s-6s; pelea cuando no queden minions sanos alrededor.' },
      { key: 'R', name: 'Último Aliento', cd: '70s - 30s', note: 'Tras tirar R gana 50% de penetración de armadura en críticos; usa E2 si logras sobrevivir.' }
    ]
  }
];
