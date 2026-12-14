// Generado a partir de la Reina-Valera 1960. No editar los textos bíblicos a mano.
// Texto bíblico: Reina-Valera 1960™ © Sociedades Bíblicas en América Latina, 1960.
// Derechos renovados 1988, Sociedades Bíblicas Unidas. Utilizado con permiso.
// (Uso permitido: hasta 500 versículos con este aviso; aquí hay 110.)
// "today" es una explicación en palabras sencillas escrita para este sitio; no es una traducción bíblica.

export type Verse = { ref: string; text: string; today: string };
export type Topic = { label: string; keywords: string[]; intro: string; verses: Verse[] };

export const TOPICS: Record<string, Topic> = {
  "ansiedad": {
    "label": "Ansiedad",
    "keywords": [
      "ansied",
      "ansios",
      "preocup",
      "estres",
      "nervios",
      "angusti",
      "agobi",
      "afan",
      "inquiet",
      "intranquil",
      "panico"
    ],
    "intro": "Querido(a), sé que tu mente no encuentra descanso. Respira profundo: no tienes que cargar con todo tú solo. Dios conoce cada preocupación tuya y quiere tomarla en Sus manos.",
    "verses": [
      {
        "ref": "Filipenses 4:6-7",
        "text": "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.",
        "today": "No vivas angustiado: cuéntale a Dios lo que necesitas, con gratitud, y Él llenará tu corazón y tu mente de una paz que no se puede explicar."
      },
      {
        "ref": "1 Pedro 5:7",
        "text": "echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.",
        "today": "Entrégale a Dios todo lo que te preocupa, porque a Él le importas de verdad."
      },
      {
        "ref": "Mateo 6:34",
        "text": "Así que, no os afanéis por el día de mañana, porque el día de mañana traerá su afán. Basta a cada día su propio mal.",
        "today": "No cargues hoy con las preocupaciones de mañana; vive un día a la vez."
      },
      {
        "ref": "Salmos 55:22",
        "text": "Echa sobre Jehová tu carga, y él te sustentará; No dejará para siempre caído al justo.",
        "today": "Pon tus cargas en manos de Dios: Él te sostendrá y no dejará que caigas."
      },
      {
        "ref": "Isaías 26:3",
        "text": "Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera; porque en ti ha confiado.",
        "today": "Quien mantiene su mente fija en Dios y confía en Él, vive en paz completa."
      },
      {
        "ref": "Juan 14:27",
        "text": "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.",
        "today": "Jesús te regala una paz distinta a la del mundo: no dejes que el miedo ni la angustia dominen tu corazón."
      }
    ]
  },
  "tristeza": {
    "label": "Tristeza",
    "keywords": [
      "trist",
      "deprim",
      "depresion",
      "llor",
      "vacio",
      "desanim",
      "sin ganas",
      "melancol",
      "dolid",
      "destrozad",
      "quebrant",
      "corazon roto",
      "desesper"
    ],
    "intro": "Siento mucho que estés pasando por esta tristeza. Tus lágrimas no pasan desapercibidas: Dios las ve, está a tu lado y quiere consolarte.",
    "verses": [
      {
        "ref": "Salmos 34:18",
        "text": "Cercano está Jehová a los quebrantados de corazón; Y salva a los contritos de espíritu.",
        "today": "Dios está muy cerca de quienes tienen el corazón roto y rescata a los que se sienten aplastados por dentro."
      },
      {
        "ref": "Salmos 42:11",
        "text": "¿Por qué te abates, oh alma mía, Y por qué te turbas dentro de mí? Espera en Dios; porque aún he de alabarle, Salvación mía y Dios mío.",
        "today": "Aunque te sientas abatido, puedes volver a esperar en Dios: todavía vas a alabarle, porque Él es tu salvación."
      },
      {
        "ref": "Mateo 5:4",
        "text": "Bienaventurados los que lloran, porque ellos recibirán consolación.",
        "today": "Los que hoy lloran no se quedarán así: Dios mismo los consolará."
      },
      {
        "ref": "Salmos 30:5",
        "text": "Porque un momento será su ira, Pero su favor dura toda la vida. Por la noche durará el lloro, Y a la mañana vendrá la alegría.",
        "today": "El llanto puede durar una noche, pero con la mañana llega la alegría."
      },
      {
        "ref": "2 Corintios 1:3-4",
        "text": "Bendito sea el Dios y Padre de nuestro Señor Jesucristo, Padre de misericordias y Dios de toda consolación, el cual nos consuela en todas nuestras tribulaciones, para que podamos también nosotros consolar a los que están en cualquier tribulación, por medio de la consolación con que nosotros somos consolados por Dios.",
        "today": "Dios es el Padre que consuela en todo dolor, y el consuelo que recibes después te permitirá consolar a otros."
      },
      {
        "ref": "Salmos 147:3",
        "text": "Él sana a los quebrantados de corazón, Y venda sus heridas.",
        "today": "Dios sana a los que tienen el corazón herido y venda sus heridas."
      }
    ]
  },
  "miedo": {
    "label": "Miedo",
    "keywords": [
      "miedo",
      "temor",
      "asust",
      "terror",
      "insegur",
      "temo ",
      "tengo pavor",
      "aterr"
    ],
    "intro": "Es normal tener miedo, y Dios no te reprocha por sentirlo. Él es más grande que aquello que temes, y no te va a soltar.",
    "verses": [
      {
        "ref": "Isaías 41:10",
        "text": "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
        "today": "No tengas miedo: Dios está contigo, te da fuerzas, te ayuda y te sostiene con Su mano."
      },
      {
        "ref": "Josué 1:9",
        "text": "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.",
        "today": "Sé valiente y no te rindas al miedo, porque Dios va contigo a dondequiera que vayas."
      },
      {
        "ref": "Salmos 27:1",
        "text": "Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?",
        "today": "Si Dios es tu luz y tu protección, no hay nada ni nadie a quien debas temer."
      },
      {
        "ref": "2 Timoteo 1:7",
        "text": "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.",
        "today": "Dios no te dio un espíritu de miedo, sino de poder, de amor y de dominio propio."
      },
      {
        "ref": "Salmos 56:3",
        "text": "En el día que temo, Yo en ti confío.",
        "today": "Cuando tenga miedo, decidiré confiar en Dios."
      },
      {
        "ref": "Salmos 46:1",
        "text": "Dios es nuestro amparo y fortaleza, Nuestro pronto auxilio en las tribulaciones.",
        "today": "Dios es tu refugio y tu fuerza; siempre está listo para ayudarte en los momentos difíciles."
      }
    ]
  },
  "soledad": {
    "label": "Soledad",
    "keywords": [
      "soledad",
      " solo ",
      " sola ",
      "solito",
      "solita",
      "estoy solo",
      "estoy sola",
      "abandon",
      "nadie me",
      "rechaz",
      "aislad",
      "sin amigos",
      "nadie me quiere",
      "ignorad"
    ],
    "intro": "Sentirse solo duele mucho. Pero quiero que sepas esto: para Dios no eres invisible. Él está contigo en este mismo momento.",
    "verses": [
      {
        "ref": "Hebreos 13:5",
        "text": "Sean vuestras costumbres sin avaricia, contentos con lo que tenéis ahora; porque él dijo: No te desampararé, ni te dejaré;",
        "today": "Dios mismo prometió: nunca te dejaré ni te abandonaré."
      },
      {
        "ref": "Salmos 27:10",
        "text": "Aunque mi padre y mi madre me dejaran, Con todo, Jehová me recogerá.",
        "today": "Aunque incluso tu padre y tu madre te dejaran, Dios te recibe y te cuida."
      },
      {
        "ref": "Deuteronomio 31:6",
        "text": "Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos, porque Jehová tu Dios es el que va contigo; no te dejará, ni te desamparará.",
        "today": "Sé fuerte y no temas: Dios camina contigo y no te va a fallar ni a desamparar."
      },
      {
        "ref": "Mateo 28:20",
        "text": "enseñándoles que guarden todas las cosas que os he mandado; y he aquí yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.",
        "today": "Jesús prometió estar contigo todos los días, hasta el fin."
      },
      {
        "ref": "Isaías 49:15",
        "text": "¿Se olvidará la mujer de lo que dio a luz, para dejar de compadecerse del hijo de su vientre? Aunque olvide ella, yo nunca me olvidaré de ti.",
        "today": "Aunque una madre llegara a olvidar a su hijo, Dios jamás se olvidará de ti."
      },
      {
        "ref": "Salmos 68:6",
        "text": "Dios hace habitar en familia a los desamparados; Saca a los cautivos a prosperidad; Mas los rebeldes habitan en tierra seca.",
        "today": "Dios da una familia a quienes están solos."
      }
    ]
  },
  "enfermedad": {
    "label": "Enfermedad",
    "keywords": [
      "enferm",
      "salud",
      "hospital",
      "diagnost",
      "cancer",
      "operacion",
      "cirugia",
      "tratamiento",
      "doctor",
      "medico",
      "sanidad",
      "sanar",
      "sane"
    ],
    "intro": "Lamento que estés enfrentando esta enfermedad. Dios te ama, cuida de tu cuerpo y de tu alma, y te acompaña en cada paso del camino.",
    "verses": [
      {
        "ref": "Jeremías 30:17",
        "text": "Mas yo haré venir sanidad para ti, y sanaré tus heridas, dice Jehová; porque desechada te llamaron, diciendo: Ésta es Sion, de la que nadie se acuerda.",
        "today": "Dios promete devolverte la salud y sanar tus heridas."
      },
      {
        "ref": "Santiago 5:15",
        "text": "Y la oración de fe salvará al enfermo, y el Señor lo levantará; y si hubiere cometido pecados, le serán perdonados.",
        "today": "La oración hecha con fe tiene poder: Dios levanta al enfermo y perdona sus pecados."
      },
      {
        "ref": "Salmos 103:2-3",
        "text": "Bendice, alma mía, a Jehová, Y no olvides ninguno de sus beneficios. Él es quien perdona todas tus iniquidades, El que sana todas tus dolencias;",
        "today": "No olvides lo bueno que Dios ha hecho: Él perdona tus faltas y sana tus enfermedades."
      },
      {
        "ref": "Isaías 53:5",
        "text": "Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados.",
        "today": "Jesús cargó con nuestro dolor y nuestras culpas; por sus heridas recibimos sanidad y paz."
      },
      {
        "ref": "Éxodo 15:26",
        "text": "y dijo: Si oyeres atentamente la voz de Jehová tu Dios, e hicieres lo recto delante de sus ojos, y dieres oído a sus mandamientos, y guardares todos sus estatutos, ninguna enfermedad de las que envié a los egipcios te enviaré a ti; porque yo soy Jehová tu sanador.",
        "today": "Dios se presenta como el que te sana."
      },
      {
        "ref": "3 Juan 1:2",
        "text": "Amado, yo deseo que tú seas prosperado en todas las cosas, y que tengas salud, así como prospera tu alma.",
        "today": "Se desea que estés bien en todo y con buena salud, así como tu alma está bien."
      }
    ]
  },
  "duelo": {
    "label": "Pérdida de un ser querido",
    "keywords": [
      "murio",
      "muerte",
      "fallec",
      "perdi a",
      "luto",
      "duelo",
      "extrano a",
      "se fue al cielo",
      "partio",
      "velorio",
      "funeral"
    ],
    "intro": "Lo siento mucho. Perder a alguien que amamos rompe el corazón. Dios llora contigo y te da una esperanza que la muerte no puede quitar.",
    "verses": [
      {
        "ref": "Juan 11:25",
        "text": "Le dijo Jesús: Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá.",
        "today": "Jesús es la resurrección y la vida: quien cree en Él vivirá aunque muera."
      },
      {
        "ref": "Apocalipsis 21:4",
        "text": "Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte, ni habrá más llanto, ni clamor, ni dolor; porque las primeras cosas pasaron.",
        "today": "Llegará el día en que Dios secará toda lágrima; ya no habrá muerte, ni llanto, ni dolor."
      },
      {
        "ref": "1 Tesalonicenses 4:13-14",
        "text": "Tampoco queremos, hermanos, que ignoréis acerca de los que duermen, para que no os entristezcáis como los otros que no tienen esperanza. Porque si creemos que Jesús murió y resucitó, así también traerá Dios con Jesús a los que durmieron en él.",
        "today": "Puedes llorar a quien partió, pero no como quien no tiene esperanza: así como Jesús resucitó, Dios traerá con Él a los que murieron creyendo."
      },
      {
        "ref": "Mateo 5:4",
        "text": "Bienaventurados los que lloran, porque ellos recibirán consolación.",
        "today": "Los que hoy lloran no se quedarán así: Dios mismo los consolará."
      },
      {
        "ref": "Salmos 147:3",
        "text": "Él sana a los quebrantados de corazón, Y venda sus heridas.",
        "today": "Dios sana a los que tienen el corazón herido y venda sus heridas."
      },
      {
        "ref": "Juan 14:1-2",
        "text": "No se turbe vuestro corazón; creéis en Dios, creed también en mí. En la casa de mi Padre muchas moradas hay; si así no fuera, yo os lo hubiera dicho; voy, pues, a preparar lugar para vosotros.",
        "today": "No se angustie tu corazón: confía en Dios. En la casa del Padre hay lugar preparado para los suyos."
      }
    ]
  },
  "culpa": {
    "label": "Culpa y perdón",
    "keywords": [
      "culpa",
      "pecado",
      "peque",
      "arrepent",
      "verguenza",
      "perdon",
      "me equivoque",
      "falle",
      "remordim",
      "hice mal",
      "no merezco"
    ],
    "intro": "Gracias por ser sincero. No hay falta tan grande que el amor de Dios no pueda perdonar. Él no te rechaza: te espera con los brazos abiertos.",
    "verses": [
      {
        "ref": "1 Juan 1:9",
        "text": "Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad.",
        "today": "Si reconoces tus faltas ante Dios, Él es fiel y justo para perdonarte y limpiarte por completo."
      },
      {
        "ref": "Isaías 1:18",
        "text": "Venid luego, dice Jehová, y estemos a cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos; si fueren rojos como el carmesí, vendrán a ser como blanca lana.",
        "today": "Aunque tus pecados parezcan muy oscuros, Dios puede dejarte completamente limpio."
      },
      {
        "ref": "Romanos 8:1",
        "text": "Ahora, pues, ninguna condenación hay para los que están en Cristo Jesús, los que no andan conforme a la carne, sino conforme al Espíritu.",
        "today": "Los que están en Cristo Jesús ya no están condenados."
      },
      {
        "ref": "Salmos 103:12",
        "text": "Cuanto está lejos el oriente del occidente, Hizo alejar de nosotros nuestras rebeliones.",
        "today": "Dios aleja de ti tus pecados tanto como el oriente está lejos del occidente."
      },
      {
        "ref": "2 Corintios 5:17",
        "text": "De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.",
        "today": "En Cristo eres una persona nueva: lo de antes quedó atrás y todo empieza de nuevo."
      },
      {
        "ref": "Miqueas 7:19",
        "text": "Él volverá a tener misericordia de nosotros; sepultará nuestras iniquidades, y echará en lo profundo del mar todos nuestros pecados.",
        "today": "Dios vuelve a tener compasión de nosotros y arroja nuestros pecados al fondo del mar."
      }
    ]
  },
  "perdonar": {
    "label": "Perdonar a otros",
    "keywords": [
      "perdonar",
      "perdonarl",
      "no puedo perdonar",
      "me cuesta perdonar",
      "me hizo dano",
      "me hicieron dano",
      "me lastim",
      "me hirio",
      "me traicion",
      "rencor",
      "resentim",
      "guardo odio"
    ],
    "intro": "Perdonar a quien te hirió es de las cosas más difíciles que existen, y Dios lo sabe. Perdonar no es decir que lo que te hicieron estuvo bien: es soltar esa carga para que deje de herirte por dentro. Dios te ayudará a hacerlo, paso a paso.",
    "verses": [
      {
        "ref": "Efesios 4:32",
        "text": "Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo.",
        "today": "Sé bondadoso y compasivo; perdona a otros de la misma manera en que Dios te perdonó a ti en Cristo."
      },
      {
        "ref": "Colosenses 3:13",
        "text": "soportándoos unos a otros, y perdonándoos unos a otros si alguno tuviere queja contra otro. De la manera que Cristo os perdonó, así también hacedlo vosotros.",
        "today": "Tengan paciencia unos con otros y, si alguien tiene una queja contra otro, perdónense, así como Cristo los perdonó."
      },
      {
        "ref": "Mateo 6:14-15",
        "text": "Porque si perdonáis a los hombres sus ofensas, os perdonará también a vosotros vuestro Padre celestial; mas si no perdonáis a los hombres sus ofensas, tampoco vuestro Padre os perdonará vuestras ofensas.",
        "today": "El perdón que recibes de Dios va de la mano con el perdón que tú das a los demás."
      },
      {
        "ref": "Mateo 18:21-22",
        "text": "Entonces se le acercó Pedro y le dijo: Señor, ¿cuántas veces perdonaré a mi hermano que peque contra mí? ¿Hasta siete? Jesús le dijo: No te digo hasta siete, sino aun hasta setenta veces siete.",
        "today": "Jesús enseñó a perdonar sin llevar la cuenta: no siete veces, sino setenta veces siete."
      },
      {
        "ref": "Marcos 11:25",
        "text": "Y cuando estéis orando, perdonad, si tenéis algo contra alguno, para que también vuestro Padre que está en los cielos os perdone a vosotros vuestras ofensas.",
        "today": "Cuando ores, suelta lo que tengas contra alguien, para que también tu Padre te perdone."
      },
      {
        "ref": "Romanos 12:19",
        "text": "No os venguéis vosotros mismos, amados míos, sino dejad lugar a la ira de Dios; porque escrito está: Mía es la venganza, yo pagaré, dice el Señor.",
        "today": "No busques venganza: deja la justicia en manos de Dios, que conoce toda la verdad."
      }
    ]
  },
  "enojo": {
    "label": "Enojo y rencor",
    "keywords": [
      "enojo",
      "enojad",
      "ira",
      "rabia",
      "rencor",
      "odio",
      "resentim",
      "no puedo perdonar",
      "traicion",
      "furios",
      "molest",
      "venganza"
    ],
    "intro": "Entiendo que estés enojado; a veces nos hieren de verdad. Dios conoce tu dolor y quiere darte paz y libertad, sin que el rencor te robe el corazón.",
    "verses": [
      {
        "ref": "Efesios 4:26",
        "text": "Airaos, pero no pequéis; no se ponga el sol sobre vuestro enojo,",
        "today": "Puedes sentir enojo, pero no dejes que te lleve a hacer daño; no termines el día guardando rabia."
      },
      {
        "ref": "Efesios 4:31-32",
        "text": "Quítense de vosotros toda amargura, enojo, ira, gritería y maledicencia, y toda malicia. Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo.",
        "today": "Suelta la amargura y la ira; sé bondadoso y perdona, así como Dios te perdonó en Cristo."
      },
      {
        "ref": "Santiago 1:19-20",
        "text": "Por esto, mis amados hermanos, todo hombre sea pronto para oír, tardo para hablar, tardo para airarse; porque la ira del hombre no obra la justicia de Dios.",
        "today": "Escucha mucho, habla poco y tarda en enojarte, porque la ira no produce lo que Dios quiere."
      },
      {
        "ref": "Colosenses 3:13",
        "text": "soportándoos unos a otros, y perdonándoos unos a otros si alguno tuviere queja contra otro. De la manera que Cristo os perdonó, así también hacedlo vosotros.",
        "today": "Tengan paciencia unos con otros y perdónense, así como el Señor los perdonó."
      },
      {
        "ref": "Proverbios 15:1",
        "text": "La blanda respuesta quita la ira; Mas la palabra áspera hace subir el furor.",
        "today": "Una respuesta amable calma el enojo; una palabra dura lo enciende más."
      },
      {
        "ref": "Romanos 12:19",
        "text": "No os venguéis vosotros mismos, amados míos, sino dejad lugar a la ira de Dios; porque escrito está: Mía es la venganza, yo pagaré, dice el Señor.",
        "today": "No busques venganza: deja la justicia en manos de Dios."
      }
    ]
  },
  "cansancio": {
    "label": "Cansancio",
    "keywords": [
      "cansad",
      "agotad",
      "sin fuerza",
      "debil",
      "no puedo mas",
      "rendir",
      "exhaust",
      "harto",
      "harta",
      "quemad"
    ],
    "intro": "Se nota que estás agotado. No tienes que ser fuerte todo el tiempo. Dios quiere darte descanso y renovar tus fuerzas.",
    "verses": [
      {
        "ref": "Mateo 11:28",
        "text": "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.",
        "today": "Jesús te invita: ven a mí con todo tu cansancio y tus cargas, y yo te daré descanso."
      },
      {
        "ref": "Isaías 40:31",
        "text": "pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.",
        "today": "Los que esperan en Dios recuperan sus fuerzas: volarán como águilas, correrán y no se cansarán."
      },
      {
        "ref": "Isaías 40:29",
        "text": "Él da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.",
        "today": "Dios da fuerzas al cansado y multiplica el vigor del que ya no tiene."
      },
      {
        "ref": "2 Corintios 12:9",
        "text": "Y me ha dicho: Bástate mi gracia; porque mi poder se perfecciona en la debilidad. Por tanto, de buena gana me gloriaré más bien en mis debilidades, para que repose sobre mí el poder de Cristo.",
        "today": "La gracia de Dios te basta: Su poder se nota más cuando tú te sientes débil."
      },
      {
        "ref": "Gálatas 6:9",
        "text": "No nos cansemos, pues, de hacer bien; porque a su tiempo segaremos, si no desmayamos.",
        "today": "No te canses de hacer el bien: a su tiempo verás el fruto, si no te rindes."
      },
      {
        "ref": "Filipenses 4:13",
        "text": "Todo lo puedo en Cristo que me fortalece.",
        "today": "Con la fuerza que Cristo te da, puedes enfrentar cualquier situación."
      }
    ]
  },
  "provision": {
    "label": "Dinero y trabajo",
    "keywords": [
      "dinero",
      "deuda",
      "trabajo",
      "desemple",
      "empleo",
      "economic",
      "pagar",
      "pobreza",
      "renta",
      "alquiler",
      "negocio",
      "despid",
      "sin plata"
    ],
    "intro": "Sé que la preocupación por el dinero o el trabajo pesa mucho. Dios conoce cada una de tus necesidades y es fiel para proveer.",
    "verses": [
      {
        "ref": "Filipenses 4:19",
        "text": "Mi Dios, pues, suplirá todo lo que os falta conforme a sus riquezas en gloria en Cristo Jesús.",
        "today": "Dios suplirá todo lo que te falta, conforme a Su riqueza en Cristo Jesús."
      },
      {
        "ref": "Mateo 6:33",
        "text": "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.",
        "today": "Pon a Dios y Su voluntad en primer lugar, y lo demás que necesitas te será dado."
      },
      {
        "ref": "Mateo 6:26",
        "text": "Mirad las aves del cielo, que no siembran, ni siegan, ni recogen en graneros; y vuestro Padre celestial las alimenta. ¿No valéis vosotros mucho más que ellas?",
        "today": "Si Dios alimenta a las aves, que no siembran ni cosechan, cuánto más cuidará de ti, que vales mucho más."
      },
      {
        "ref": "Salmos 37:25",
        "text": "Joven fui, y he envejecido, Y no he visto justo desamparado, Ni su descendencia que mendigue pan.",
        "today": "El salmista, ya anciano, nunca vio al justo desamparado ni a sus hijos pidiendo pan."
      },
      {
        "ref": "Salmos 23:1",
        "text": "Jehová es mi pastor; nada me faltará.",
        "today": "Si Dios es tu pastor, nada esencial te faltará."
      },
      {
        "ref": "Deuteronomio 8:18",
        "text": "Sino acuérdate de Jehová tu Dios, porque él te da el poder para hacer las riquezas, a fin de confirmar su pacto que juró a tus padres, como en este día.",
        "today": "Recuerda que es Dios quien te da la capacidad de trabajar y prosperar."
      }
    ]
  },
  "familia": {
    "label": "Familia y pareja",
    "keywords": [
      "familia",
      "matrimonio",
      "espos",
      "hijo",
      "hija",
      "padres",
      "mama",
      "papa",
      "divorc",
      "pareja",
      "novi",
      "separac",
      "hogar"
    ],
    "intro": "Tu familia es muy importante para Dios. Él quiere sanar las heridas, unir los corazones y bendecir tu hogar.",
    "verses": [
      {
        "ref": "Josué 24:15",
        "text": "Y si mal os parece servir a Jehová, escogeos hoy a quién sirváis; si a los dioses a quienes sirvieron vuestros padres, cuando estuvieron al otro lado del río, o a los dioses de los amorreos en cuya tierra habitáis; pero yo y mi casa serviremos a Jehová.",
        "today": "Puedes tomar la decisión de que tú y tu casa servirán a Dios."
      },
      {
        "ref": "1 Corintios 13:4-7",
        "text": "El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece; no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor; no se goza de la injusticia, mas se goza de la verdad. Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.",
        "today": "El amor verdadero es paciente y bondadoso; no es celoso, ni orgulloso, ni guarda rencor; todo lo soporta, todo lo cree, todo lo espera."
      },
      {
        "ref": "Efesios 4:2",
        "text": "con toda humildad y mansedumbre, soportándoos con paciencia los unos a los otros en amor,",
        "today": "Trátense con humildad, mansedumbre y paciencia, soportándose con amor."
      },
      {
        "ref": "Proverbios 22:6",
        "text": "Instruye al niño en su camino, Y aun cuando fuere viejo no se apartará de él.",
        "today": "Enseña a tus hijos el buen camino desde pequeños, y cuando crezcan no se apartarán de él."
      },
      {
        "ref": "Salmos 127:1",
        "text": "Si Jehová no edificare la casa, En vano trabajan los que la edifican; Si Jehová no guardare la ciudad, En vano vela la guardia.",
        "today": "Si Dios no está en el centro de la casa, el esfuerzo por construirla es en vano."
      },
      {
        "ref": "Hechos 16:31",
        "text": "Ellos dijeron: Cree en el Señor Jesucristo, y serás salvo, tú y tu casa.",
        "today": "Cree en el Señor Jesucristo y serás salvo, tú y tu familia."
      }
    ]
  },
  "decisiones": {
    "label": "Decisiones y rumbo",
    "keywords": [
      "decision",
      "decidir",
      "confund",
      "no se que hacer",
      "rumbo",
      "futuro",
      "proposito",
      "direccion",
      "perdid",
      "duda",
      "indecis",
      "camino"
    ],
    "intro": "No saber qué camino tomar produce mucha inquietud. Pero no caminas a ciegas: Dios promete guiarte paso a paso.",
    "verses": [
      {
        "ref": "Proverbios 3:5-6",
        "text": "Fíate de Jehová de todo tu corazón, Y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, Y él enderezará tus veredas.",
        "today": "Confía en Dios con todo tu corazón y no solo en tu propio entendimiento; tenlo en cuenta en todo y Él guiará tu camino."
      },
      {
        "ref": "Santiago 1:5",
        "text": "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.",
        "today": "Si te falta sabiduría, pídesela a Dios: Él la da a todos con generosidad y sin reprochar."
      },
      {
        "ref": "Salmos 32:8",
        "text": "Te haré entender, y te enseñaré el camino en que debes andar; Sobre ti fijaré mis ojos.",
        "today": "Dios promete enseñarte el camino y aconsejarte, cuidándote con Su mirada."
      },
      {
        "ref": "Jeremías 29:11",
        "text": "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
        "today": "Dios tiene pensamientos de paz para ti, no de mal, para darte el final que esperas."
      },
      {
        "ref": "Isaías 30:21",
        "text": "Entonces tus oídos oirán a tus espaldas palabra que diga: Éste es el camino, andad por él; y no echéis a la mano derecha, ni tampoco torzáis a la mano izquierda.",
        "today": "Cuando dudes si ir a la derecha o a la izquierda, escucharás la guía de Dios: este es el camino, anda por él."
      },
      {
        "ref": "Salmos 119:105",
        "text": "Lámpara es a mis pies tu palabra, Y lumbrera a mi camino.",
        "today": "La Palabra de Dios es como una lámpara que ilumina tus pasos."
      }
    ]
  },
  "tentacion": {
    "label": "Tentación y vicios",
    "keywords": [
      "tentacion",
      "adiccion",
      "vicio",
      "alcohol",
      "droga",
      "pornograf",
      "apuesta",
      "recai",
      "fumar",
      "borrach"
    ],
    "intro": "Gracias por reconocer tu lucha; ese ya es un paso valiente. No estás solo: Dios te da fuerza y siempre te muestra una salida.",
    "verses": [
      {
        "ref": "1 Corintios 10:13",
        "text": "No os ha sobrevenido ninguna tentación que no sea humana; pero fiel es Dios, que no os dejará ser tentados más de lo que podéis resistir, sino que dará también juntamente con la tentación la salida, para que podáis soportar.",
        "today": "Ninguna tentación es más fuerte de lo que puedes soportar: Dios es fiel y siempre te dará una salida."
      },
      {
        "ref": "Santiago 4:7",
        "text": "Someteos, pues, a Dios; resistid al diablo, y huirá de vosotros.",
        "today": "Acércate a Dios y resiste al mal, y el mal huirá de ti."
      },
      {
        "ref": "Gálatas 5:16",
        "text": "Digo, pues: Andad en el Espíritu, y no satisfagáis los deseos de la carne.",
        "today": "Deja que el Espíritu de Dios guíe tu vida, y no cederás a los malos deseos."
      },
      {
        "ref": "Hebreos 4:15-16",
        "text": "Porque no tenemos un sumo sacerdote que no pueda compadecerse de nuestras debilidades, sino uno que fue tentado en todo según nuestra semejanza, pero sin pecado. Acerquémonos, pues, confiadamente al trono de la gracia, para alcanzar misericordia y hallar gracia para el oportuno socorro.",
        "today": "Jesús entiende tu lucha porque Él también fue tentado; acércate con confianza y recibirás ayuda cuando la necesites."
      },
      {
        "ref": "Mateo 26:41",
        "text": "Velad y orad, para que no entréis en tentación; el espíritu a la verdad está dispuesto, pero la carne es débil.",
        "today": "Mantente alerta y ora, porque el espíritu está dispuesto, pero el cuerpo es débil."
      },
      {
        "ref": "Romanos 6:14",
        "text": "Porque el pecado no se enseñoreará de vosotros; pues no estáis bajo la ley, sino bajo la gracia.",
        "today": "El pecado ya no tiene que dominarte, porque vives bajo la gracia de Dios."
      }
    ]
  },
  "gratitud": {
    "label": "Gratitud y alegría",
    "keywords": [
      "feliz",
      "alegr",
      "agradec",
      "bendecid",
      "content",
      "gozo",
      "gracias a dios",
      "muy bien",
      "estoy bien",
      "emocionad",
      "en paz"
    ],
    "intro": "¡Qué alegría saberlo! Dios se goza contigo. Dale gracias por este día y por todo lo bueno que te ha dado.",
    "verses": [
      {
        "ref": "Salmos 118:24",
        "text": "Éste es el día que hizo Jehová; Nos gozaremos y alegraremos en él.",
        "today": "Este es el día que Dios hizo: alégrate y disfrútalo."
      },
      {
        "ref": "1 Tesalonicenses 5:16-18",
        "text": "Estad siempre gozosos. Orad sin cesar. Dad gracias en todo, porque ésta es la voluntad de Dios para con vosotros en Cristo Jesús.",
        "today": "Vive con alegría, ora siempre y da gracias en toda situación: eso es lo que Dios quiere para ti."
      },
      {
        "ref": "Salmos 100:4",
        "text": "Entrad por sus puertas con acción de gracias, Por sus atrios con alabanza; Alabadle, bendecid su nombre.",
        "today": "Acércate a Dios con gratitud y alabanza, y bendice Su nombre."
      },
      {
        "ref": "Filipenses 4:4",
        "text": "Regocijaos en el Señor siempre. Otra vez digo: ¡Regocijaos!",
        "today": "Alégrate en el Señor siempre; otra vez lo digo: ¡alégrate!"
      },
      {
        "ref": "Salmos 16:11",
        "text": "Me mostrarás la senda de la vida; En tu presencia hay plenitud de gozo; Delicias a tu diestra para siempre.",
        "today": "En la presencia de Dios hay alegría plena y delicias para siempre."
      },
      {
        "ref": "Santiago 1:17",
        "text": "Toda buena dádiva y todo don perfecto desciende de lo alto, del Padre de las luces, en el cual no hay mudanza, ni sombra de variación.",
        "today": "Todo lo bueno que recibes viene de Dios, el Padre de las luces, que nunca cambia."
      }
    ]
  },
  "esperanza": {
    "label": "Esperanza",
    "keywords": [],
    "intro": "Gracias por contarme lo que vives. Dios te escucha y te ama más de lo que imaginas. Estas palabras son para ti hoy.",
    "verses": [
      {
        "ref": "Romanos 8:28",
        "text": "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados.",
        "today": "Dios hace que todas las cosas obren para bien en la vida de quienes lo aman."
      },
      {
        "ref": "Lamentaciones 3:22-23",
        "text": "Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.",
        "today": "Gracias al amor de Dios no somos consumidos: Su misericordia es nueva cada mañana y Su fidelidad es grande."
      },
      {
        "ref": "Jeremías 33:3",
        "text": "Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces.",
        "today": "Dios te invita a hablarle: Él te responderá y te mostrará cosas grandes que no conoces."
      },
      {
        "ref": "Salmos 121:1-2",
        "text": "Alzaré mis ojos a los montes; ¿De dónde vendrá mi socorro? Mi socorro viene de Jehová, Que hizo los cielos y la tierra.",
        "today": "Cuando busques ayuda, recuerda que viene de Dios, el creador del cielo y la tierra."
      },
      {
        "ref": "Juan 3:16",
        "text": "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.",
        "today": "Dios te ama tanto que dio a Su Hijo, para que quien crea en Él no se pierda, sino que tenga vida eterna."
      },
      {
        "ref": "Romanos 15:13",
        "text": "Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo.",
        "today": "Que Dios, fuente de esperanza, te llene de alegría y paz al confiar en Él."
      }
    ]
  },
  "crisis": {
    "label": "Necesitas ayuda ahora",
    "keywords": [
      "suicid",
      "quitarme la vida",
      "matarme",
      "no quiero vivir",
      "quiero morir",
      "morirme",
      "hacerme dano",
      "cortarme",
      "acabar con todo",
      "no vale la pena vivir"
    ],
    "intro": "Tu vida es muy valiosa para Dios y para nosotros. Por favor, no estés solo con esto: busca ayuda ahora mismo.",
    "verses": [
      {
        "ref": "Salmos 34:18",
        "text": "Cercano está Jehová a los quebrantados de corazón; Y salva a los contritos de espíritu.",
        "today": "Dios está muy cerca de quienes tienen el corazón roto y rescata a los que se sienten aplastados por dentro."
      },
      {
        "ref": "Jeremías 29:11",
        "text": "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
        "today": "Dios tiene pensamientos de paz para ti, no de mal, para darte el final que esperas."
      },
      {
        "ref": "Salmos 139:14",
        "text": "Te alabaré; porque formidables, maravillosas son tus obras; Estoy maravillado, Y mi alma lo sabe muy bien.",
        "today": "Dios te formó con cuidado: Sus obras son maravillosas, y tú eres una de ellas."
      }
    ]
  }
};
