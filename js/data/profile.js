/**
 * Perfil oficial y configuración de cuentas/campeones de VladSuo
 */
window.VLADSUO_PROFILE = {
  name: 'VladSuo',
  tagline: 'Challenger LAS / BR • OTP Vladimir, Yone & Yasuo',
  bio: 'Guía interactiva estilo Champion Select diseñada con el estilo de VladSuo. Selecciona tu campeón y el rival en línea para ver runas, build, hechizos, cooldowns clave y cómo ganar el matchup.',
  twitch: {
    username: 'vladsuo',
    url: 'https://www.twitch.tv/vladsuo',
    label: 'twitch.tv/vladsuo'
  },
  multisearchLas:
    'https://op.gg/es/lol/multisearch/las?summoners=VladSuo%23CR7%2Cvladsuo+2%23CR7%2CVlaDzukill%23ISLA%E0%B8%84',
  accounts: [
    {
      name: 'VladSuo',
      tag: 'CR7',
      region: 'LAS',
      role: 'Cuenta Principal LAS',
      url: 'https://op.gg/es/lol/summoners/las/VladSuo-CR7',
      champs: ['Vladimir', 'Yasuo', 'Yone']
    },
    {
      name: 'vladsuo 2',
      tag: 'CR7',
      region: 'LAS',
      role: 'Smurf / Climb LAS',
      url: 'https://op.gg/es/lol/summoners/las/vladsuo%202-CR7',
      champs: ['Yasuo', 'Yone', 'Vladimir']
    },
    {
      name: 'VlaDzukill',
      tag: 'ISLAค',
      region: 'LAS',
      role: 'Cuenta LAS',
      url: 'https://op.gg/es/lol/summoners/las/VlaDzukill-ISLA%E0%B8%84',
      champs: ['Yone', 'Yasuo', 'Vladimir']
    },
    {
      name: 'VladSuo',
      tag: 'Yasuo',
      region: 'BR',
      role: 'Servidor Brasil',
      url: 'https://op.gg/es/lol/summoners/br/VladSuo-Yasuo',
      champs: ['Yasuo', 'Yone', 'Vladimir']
    }
  ],
  champions: {
    vladimir: {
      key: 'vladimir',
      id: 'Vladimir',
      name: 'Vladimir',
      title: 'El Segador Carmesí',
      quote: 'La sangre fluye hacia quien sabe esperar su spike.',
      playstyle:
        'Hipercarry de escalado AP con sustain infinito en línea. Sobrevive hasta nivel 7-9 y borra teamfights con R + E cargada + Q potenciada + Charco.',
      tags: ['Escalado 1v9', 'Sustain Infinito', 'Mid / Top', 'Fase Veloz / Aery'],
      defaultSkin: 14,
      fallbackSkins: [
        { num: 0, name: 'Vladimir Clásico' },
        { num: 1, name: 'Conde Vladimir' },
        { num: 2, name: 'Marqués Vladimir' },
        { num: 3, name: 'Nosferatu Vladimir' },
        { num: 5, name: 'Vladimir Vándalo' },
        { num: 6, name: 'Vladimir Señor de la Sangre' },
        { num: 7, name: 'Vladimir Robaalmas' },
        { num: 8, name: 'Vladimir Academia' },
        { num: 14, name: 'Vladimir Aguas Estancadas' },
        { num: 21, name: 'Vladimir Anochecer' },
        { num: 30, name: 'Vladimir Pacto Quebrantado' }
      ]
    },
    yone: {
      key: 'yone',
      id: 'Yone',
      name: 'Yone',
      title: 'El Imperecedero',
      quote: 'Un filo corta el cuerpo; el otro sella el destino.',
      playstyle:
        'Asesino-luchador de daño mixto con iniciación a distancia mediante E + Q3 + R. Domina sidelane, castiga errores de posicionamiento y vuelve a salvo con su espíritu.',
      tags: ['Daño Mixto', 'Iniciación E+R', 'Mid / Top', 'Compás Letal / Conquistador'],
      defaultSkin: 1,
      fallbackSkins: [
        { num: 0, name: 'Yone Clásico' },
        { num: 1, name: 'Yone Flor Espiritual' },
        { num: 10, name: 'Yone Academia de Combate' },
        { num: 19, name: 'Yone Portador del Amanecer' },
        { num: 26, name: 'Yone Canción del Océano' },
        { num: 35, name: 'Yone Tinta Sombría' },
        { num: 45, name: 'Yone HEARTSTEEL' },
        { num: 55, name: 'Yone High Noon' }
      ]
    },
    yasuo: {
      key: 'yasuo',
      id: 'Yasuo',
      name: 'Yasuo',
      title: 'El Imperdonable',
      quote: 'La muerte es como el viento, siempre a mi lado.',
      playstyle:
        'Duelista de movilidad extrema entre súbditos. Neutraliza proyectiles clave con el Muro de Viento (W), abusa del nivel 1-2 y snowballea con 100% de crítico en dos ítems.',
      tags: ['Movilidad en Oleada', 'Muro de Viento', 'Mid / Top', 'Compás Letal / Conquistador'],
      defaultSkin: 0,
      fallbackSkins: [
        { num: 0, name: 'Yasuo Clásico' },
        { num: 1, name: 'Yasuo Solo ante el Peligro' },
        { num: 2, name: 'PROYECTO: Yasuo' },
        { num: 3, name: 'Yasuo Luna de Sangre' },
        { num: 9, name: 'Yasuo Portador del Anochecer' },
        { num: 10, name: 'Yasuo Odisea' },
        { num: 17, name: 'Yasuo Jefe de Batalla' },
        { num: 18, name: 'Yasuo True Damage' },
        { num: 36, name: 'Yasuo Flor Espiritual' },
        { num: 54, name: 'Yasuo Dragón de la Verdad' },
        { num: 55, name: 'Yasuo Dragón de los Sueños' },
        { num: 68, name: 'Yasuo Tinta Sombría' }
      ]
    }
  }
};
