# (libro_en_json, nombre_mostrado, capitulo, versiculo_inicio, versiculo_fin, explicacion)
T = {}
def t(key, label, keywords, intro, verses):
    T[key] = dict(label=label, keywords=keywords, intro=intro, verses=verses)

t("ansiedad", "Ansiedad", ["ansied","ansios","preocup","estres","nervios","angusti","agobi","afan","inquiet","intranquil","panico"],
  "Querido(a), sé que tu mente no encuentra descanso. Respira profundo: no tienes que cargar con todo tú solo. Dios conoce cada preocupación tuya y quiere tomarla en Sus manos.",
  [("Filipenses","Filipenses",4,6,7,"No vivas angustiado: cuéntale a Dios lo que necesitas, con gratitud, y Él llenará tu corazón y tu mente de una paz que no se puede explicar."),
   ("1 Pedro","1 Pedro",5,7,7,"Entrégale a Dios todo lo que te preocupa, porque a Él le importas de verdad."),
   ("S. Mateo","Mateo",6,34,34,"No cargues hoy con las preocupaciones de mañana; vive un día a la vez."),
   ("Salmos","Salmos",55,22,22,"Pon tus cargas en manos de Dios: Él te sostendrá y no dejará que caigas."),
   ("Isaías","Isaías",26,3,3,"Quien mantiene su mente fija en Dios y confía en Él, vive en paz completa."),
   ("S.Juan","Juan",14,27,27,"Jesús te regala una paz distinta a la del mundo: no dejes que el miedo ni la angustia dominen tu corazón.")])

t("tristeza", "Tristeza", ["trist","deprim","depresion","llor","vacio","desanim","sin ganas","melancol","dolid","destrozad","quebrant","corazon roto","desesper"],
  "Siento mucho que estés pasando por esta tristeza. Tus lágrimas no pasan desapercibidas: Dios las ve, está a tu lado y quiere consolarte.",
  [("Salmos","Salmos",34,18,18,"Dios está muy cerca de quienes tienen el corazón roto y rescata a los que se sienten aplastados por dentro."),
   ("Salmos","Salmos",42,11,11,"Aunque te sientas abatido, puedes volver a esperar en Dios: todavía vas a alabarle, porque Él es tu salvación."),
   ("S. Mateo","Mateo",5,4,4,"Los que hoy lloran no se quedarán así: Dios mismo los consolará."),
   ("Salmos","Salmos",30,5,5,"El llanto puede durar una noche, pero con la mañana llega la alegría."),
   ("2 Corintios","2 Corintios",1,3,4,"Dios es el Padre que consuela en todo dolor, y el consuelo que recibes después te permitirá consolar a otros."),
   ("Salmos","Salmos",147,3,3,"Dios sana a los que tienen el corazón herido y venda sus heridas.")])

t("miedo", "Miedo", ["miedo","temor","asust","terror","insegur","temo ","tengo pavor","aterr"],
  "Es normal tener miedo, y Dios no te reprocha por sentirlo. Él es más grande que aquello que temes, y no te va a soltar.",
  [("Isaías","Isaías",41,10,10,"No tengas miedo: Dios está contigo, te da fuerzas, te ayuda y te sostiene con Su mano."),
   ("Josué","Josué",1,9,9,"Sé valiente y no te rindas al miedo, porque Dios va contigo a dondequiera que vayas."),
   ("Salmos","Salmos",27,1,1,"Si Dios es tu luz y tu protección, no hay nada ni nadie a quien debas temer."),
   ("2 Timoteo","2 Timoteo",1,7,7,"Dios no te dio un espíritu de miedo, sino de poder, de amor y de dominio propio."),
   ("Salmos","Salmos",56,3,3,"Cuando tenga miedo, decidiré confiar en Dios."),
   ("Salmos","Salmos",46,1,1,"Dios es tu refugio y tu fuerza; siempre está listo para ayudarte en los momentos difíciles.")])

t("soledad", "Soledad", ["soledad"," solo "," sola ","solito","solita","estoy solo","estoy sola","abandon","nadie me","rechaz","aislad","sin amigos","nadie me quiere","ignorad"],
  "Sentirse solo duele mucho. Pero quiero que sepas esto: para Dios no eres invisible. Él está contigo en este mismo momento.",
  [("Hebreos","Hebreos",13,5,5,"Dios mismo prometió: nunca te dejaré ni te abandonaré."),
   ("Salmos","Salmos",27,10,10,"Aunque incluso tu padre y tu madre te dejaran, Dios te recibe y te cuida."),
   ("Deuteronomio","Deuteronomio",31,6,6,"Sé fuerte y no temas: Dios camina contigo y no te va a fallar ni a desamparar."),
   ("S. Mateo","Mateo",28,20,20,"Jesús prometió estar contigo todos los días, hasta el fin."),
   ("Isaías","Isaías",49,15,15,"Aunque una madre llegara a olvidar a su hijo, Dios jamás se olvidará de ti."),
   ("Salmos","Salmos",68,6,6,"Dios da una familia a quienes están solos.")])

t("enfermedad", "Enfermedad", ["enferm","salud","hospital","diagnost","cancer","operacion","cirugia","tratamiento","doctor","medico","sanidad","sanar","sane"],
  "Lamento que estés enfrentando esta enfermedad. Dios te ama, cuida de tu cuerpo y de tu alma, y te acompaña en cada paso del camino.",
  [("Jeremías","Jeremías",30,17,17,"Dios promete devolverte la salud y sanar tus heridas."),
   ("Santiago","Santiago",5,15,15,"La oración hecha con fe tiene poder: Dios levanta al enfermo y perdona sus pecados."),
   ("Salmos","Salmos",103,2,3,"No olvides lo bueno que Dios ha hecho: Él perdona tus faltas y sana tus enfermedades."),
   ("Isaías","Isaías",53,5,5,"Jesús cargó con nuestro dolor y nuestras culpas; por sus heridas recibimos sanidad y paz."),
   ("Éxodo","Éxodo",15,26,26,"Dios se presenta como el que te sana."),
   ("3 Juan","3 Juan",1,2,2,"Se desea que estés bien en todo y con buena salud, así como tu alma está bien.")])

t("duelo", "Pérdida de un ser querido", ["murio","muerte","fallec","perdi a","luto","duelo","extrano a","se fue al cielo","partio","velorio","funeral"],
  "Lo siento mucho. Perder a alguien que amamos rompe el corazón. Dios llora contigo y te da una esperanza que la muerte no puede quitar.",
  [("S.Juan","Juan",11,25,25,"Jesús es la resurrección y la vida: quien cree en Él vivirá aunque muera."),
   ("Apocalipsis","Apocalipsis",21,4,4,"Llegará el día en que Dios secará toda lágrima; ya no habrá muerte, ni llanto, ni dolor."),
   ("1 Tesalonicenses","1 Tesalonicenses",4,13,14,"Puedes llorar a quien partió, pero no como quien no tiene esperanza: así como Jesús resucitó, Dios traerá con Él a los que murieron creyendo."),
   ("S. Mateo","Mateo",5,4,4,"Los que hoy lloran no se quedarán así: Dios mismo los consolará."),
   ("Salmos","Salmos",147,3,3,"Dios sana a los que tienen el corazón herido y venda sus heridas."),
   ("S.Juan","Juan",14,1,2,"No se angustie tu corazón: confía en Dios. En la casa del Padre hay lugar preparado para los suyos.")])

t("culpa", "Culpa y perdón", ["culpa","pecado","peque","arrepent","verguenza","perdon","me equivoque","falle","remordim","hice mal","no merezco"],
  "Gracias por ser sincero. No hay falta tan grande que el amor de Dios no pueda perdonar. Él no te rechaza: te espera con los brazos abiertos.",
  [("1 Juan","1 Juan",1,9,9,"Si reconoces tus faltas ante Dios, Él es fiel y justo para perdonarte y limpiarte por completo."),
   ("Isaías","Isaías",1,18,18,"Aunque tus pecados parezcan muy oscuros, Dios puede dejarte completamente limpio."),
   ("Romanos","Romanos",8,1,1,"Los que están en Cristo Jesús ya no están condenados."),
   ("Salmos","Salmos",103,12,12,"Dios aleja de ti tus pecados tanto como el oriente está lejos del occidente."),
   ("2 Corintios","2 Corintios",5,17,17,"En Cristo eres una persona nueva: lo de antes quedó atrás y todo empieza de nuevo."),
   ("Miqueas","Miqueas",7,19,19,"Dios vuelve a tener compasión de nosotros y arroja nuestros pecados al fondo del mar.")])

t("perdonar", "Perdonar a otros", ["perdonar","perdonarl","no puedo perdonar","me cuesta perdonar","me hizo dano","me hicieron dano","me lastim","me hirio","me traicion","rencor","resentim","guardo odio"],
  "Perdonar a quien te hirió es de las cosas más difíciles que existen, y Dios lo sabe. Perdonar no es decir que lo que te hicieron estuvo bien: es soltar esa carga para que deje de herirte por dentro. Dios te ayudará a hacerlo, paso a paso.",
  [("Efesios","Efesios",4,32,32,"Sé bondadoso y compasivo; perdona a otros de la misma manera en que Dios te perdonó a ti en Cristo."),
   ("Colosenses","Colosenses",3,13,13,"Tengan paciencia unos con otros y, si alguien tiene una queja contra otro, perdónense, así como Cristo los perdonó."),
   ("S. Mateo","Mateo",6,14,15,"El perdón que recibes de Dios va de la mano con el perdón que tú das a los demás."),
   ("S. Mateo","Mateo",18,21,22,"Jesús enseñó a perdonar sin llevar la cuenta: no siete veces, sino setenta veces siete."),
   ("S. Marcos","Marcos",11,25,25,"Cuando ores, suelta lo que tengas contra alguien, para que también tu Padre te perdone."),
   ("Romanos","Romanos",12,19,19,"No busques venganza: deja la justicia en manos de Dios, que conoce toda la verdad.")])

t("enojo", "Enojo y rencor", ["enojo","enojad","ira","rabia","rencor","odio","resentim","no puedo perdonar","traicion","furios","molest","venganza"],
  "Entiendo que estés enojado; a veces nos hieren de verdad. Dios conoce tu dolor y quiere darte paz y libertad, sin que el rencor te robe el corazón.",
  [("Efesios","Efesios",4,26,26,"Puedes sentir enojo, pero no dejes que te lleve a hacer daño; no termines el día guardando rabia."),
   ("Efesios","Efesios",4,31,32,"Suelta la amargura y la ira; sé bondadoso y perdona, así como Dios te perdonó en Cristo."),
   ("Santiago","Santiago",1,19,20,"Escucha mucho, habla poco y tarda en enojarte, porque la ira no produce lo que Dios quiere."),
   ("Colosenses","Colosenses",3,13,13,"Tengan paciencia unos con otros y perdónense, así como el Señor los perdonó."),
   ("Proverbios","Proverbios",15,1,1,"Una respuesta amable calma el enojo; una palabra dura lo enciende más."),
   ("Romanos","Romanos",12,19,19,"No busques venganza: deja la justicia en manos de Dios.")])

t("cansancio", "Cansancio", ["cansad","agotad","sin fuerza","debil","no puedo mas","rendir","exhaust","harto","harta","quemad"],
  "Se nota que estás agotado. No tienes que ser fuerte todo el tiempo. Dios quiere darte descanso y renovar tus fuerzas.",
  [("S. Mateo","Mateo",11,28,28,"Jesús te invita: ven a mí con todo tu cansancio y tus cargas, y yo te daré descanso."),
   ("Isaías","Isaías",40,31,31,"Los que esperan en Dios recuperan sus fuerzas: volarán como águilas, correrán y no se cansarán."),
   ("Isaías","Isaías",40,29,29,"Dios da fuerzas al cansado y multiplica el vigor del que ya no tiene."),
   ("2 Corintios","2 Corintios",12,9,9,"La gracia de Dios te basta: Su poder se nota más cuando tú te sientes débil."),
   ("Gálatas","Gálatas",6,9,9,"No te canses de hacer el bien: a su tiempo verás el fruto, si no te rindes."),
   ("Filipenses","Filipenses",4,13,13,"Con la fuerza que Cristo te da, puedes enfrentar cualquier situación.")])

t("provision", "Dinero y trabajo", ["dinero","deuda","trabajo","desemple","empleo","economic","pagar","pobreza","renta","alquiler","negocio","despid","sin plata"],
  "Sé que la preocupación por el dinero o el trabajo pesa mucho. Dios conoce cada una de tus necesidades y es fiel para proveer.",
  [("Filipenses","Filipenses",4,19,19,"Dios suplirá todo lo que te falta, conforme a Su riqueza en Cristo Jesús."),
   ("S. Mateo","Mateo",6,33,33,"Pon a Dios y Su voluntad en primer lugar, y lo demás que necesitas te será dado."),
   ("S. Mateo","Mateo",6,26,26,"Si Dios alimenta a las aves, que no siembran ni cosechan, cuánto más cuidará de ti, que vales mucho más."),
   ("Salmos","Salmos",37,25,25,"El salmista, ya anciano, nunca vio al justo desamparado ni a sus hijos pidiendo pan."),
   ("Salmos","Salmos",23,1,1,"Si Dios es tu pastor, nada esencial te faltará."),
   ("Deuteronomio","Deuteronomio",8,18,18,"Recuerda que es Dios quien te da la capacidad de trabajar y prosperar.")])

t("familia", "Familia y pareja", ["familia","matrimonio","espos","hijo","hija","padres","mama","papa","divorc","pareja","novi","separac","hogar"],
  "Tu familia es muy importante para Dios. Él quiere sanar las heridas, unir los corazones y bendecir tu hogar.",
  [("Josué","Josué",24,15,15,"Puedes tomar la decisión de que tú y tu casa servirán a Dios."),
   ("1 Corintios","1 Corintios",13,4,7,"El amor verdadero es paciente y bondadoso; no es celoso, ni orgulloso, ni guarda rencor; todo lo soporta, todo lo cree, todo lo espera."),
   ("Efesios","Efesios",4,2,2,"Trátense con humildad, mansedumbre y paciencia, soportándose con amor."),
   ("Proverbios","Proverbios",22,6,6,"Enseña a tus hijos el buen camino desde pequeños, y cuando crezcan no se apartarán de él."),
   ("Salmos","Salmos",127,1,1,"Si Dios no está en el centro de la casa, el esfuerzo por construirla es en vano."),
   ("Hechos","Hechos",16,31,31,"Cree en el Señor Jesucristo y serás salvo, tú y tu familia.")])

t("decisiones", "Decisiones y rumbo", ["decision","decidir","confund","no se que hacer","rumbo","futuro","proposito","direccion","perdid","duda","indecis","camino"],
  "No saber qué camino tomar produce mucha inquietud. Pero no caminas a ciegas: Dios promete guiarte paso a paso.",
  [("Proverbios","Proverbios",3,5,6,"Confía en Dios con todo tu corazón y no solo en tu propio entendimiento; tenlo en cuenta en todo y Él guiará tu camino."),
   ("Santiago","Santiago",1,5,5,"Si te falta sabiduría, pídesela a Dios: Él la da a todos con generosidad y sin reprochar."),
   ("Salmos","Salmos",32,8,8,"Dios promete enseñarte el camino y aconsejarte, cuidándote con Su mirada."),
   ("Jeremías","Jeremías",29,11,11,"Dios tiene pensamientos de paz para ti, no de mal, para darte el final que esperas."),
   ("Isaías","Isaías",30,21,21,"Cuando dudes si ir a la derecha o a la izquierda, escucharás la guía de Dios: este es el camino, anda por él."),
   ("Salmos","Salmos",119,105,105,"La Palabra de Dios es como una lámpara que ilumina tus pasos.")])

t("tentacion", "Tentación y vicios", ["tentacion","adiccion","vicio","alcohol","droga","pornograf","apuesta","recai","fumar","borrach"],
  "Gracias por reconocer tu lucha; ese ya es un paso valiente. No estás solo: Dios te da fuerza y siempre te muestra una salida.",
  [("1 Corintios","1 Corintios",10,13,13,"Ninguna tentación es más fuerte de lo que puedes soportar: Dios es fiel y siempre te dará una salida."),
   ("Santiago","Santiago",4,7,7,"Acércate a Dios y resiste al mal, y el mal huirá de ti."),
   ("Gálatas","Gálatas",5,16,16,"Deja que el Espíritu de Dios guíe tu vida, y no cederás a los malos deseos."),
   ("Hebreos","Hebreos",4,15,16,"Jesús entiende tu lucha porque Él también fue tentado; acércate con confianza y recibirás ayuda cuando la necesites."),
   ("S. Mateo","Mateo",26,41,41,"Mantente alerta y ora, porque el espíritu está dispuesto, pero el cuerpo es débil."),
   ("Romanos","Romanos",6,14,14,"El pecado ya no tiene que dominarte, porque vives bajo la gracia de Dios.")])

t("gratitud", "Gratitud y alegría", ["feliz","alegr","agradec","bendecid","content","gozo","gracias a dios","muy bien","estoy bien","emocionad","en paz"],
  "¡Qué alegría saberlo! Dios se goza contigo. Dale gracias por este día y por todo lo bueno que te ha dado.",
  [("Salmos","Salmos",118,24,24,"Este es el día que Dios hizo: alégrate y disfrútalo."),
   ("1 Tesalonicenses","1 Tesalonicenses",5,16,18,"Vive con alegría, ora siempre y da gracias en toda situación: eso es lo que Dios quiere para ti."),
   ("Salmos","Salmos",100,4,4,"Acércate a Dios con gratitud y alabanza, y bendice Su nombre."),
   ("Filipenses","Filipenses",4,4,4,"Alégrate en el Señor siempre; otra vez lo digo: ¡alégrate!"),
   ("Salmos","Salmos",16,11,11,"En la presencia de Dios hay alegría plena y delicias para siempre."),
   ("Santiago","Santiago",1,17,17,"Todo lo bueno que recibes viene de Dios, el Padre de las luces, que nunca cambia.")])

t("esperanza", "Esperanza", [],
  "Gracias por contarme lo que vives. Dios te escucha y te ama más de lo que imaginas. Estas palabras son para ti hoy.",
  [("Romanos","Romanos",8,28,28,"Dios hace que todas las cosas obren para bien en la vida de quienes lo aman."),
   ("Lamentaciones","Lamentaciones",3,22,23,"Gracias al amor de Dios no somos consumidos: Su misericordia es nueva cada mañana y Su fidelidad es grande."),
   ("Jeremías","Jeremías",33,3,3,"Dios te invita a hablarle: Él te responderá y te mostrará cosas grandes que no conoces."),
   ("Salmos","Salmos",121,1,2,"Cuando busques ayuda, recuerda que viene de Dios, el creador del cielo y la tierra."),
   ("S.Juan","Juan",3,16,16,"Dios te ama tanto que dio a Su Hijo, para que quien crea en Él no se pierda, sino que tenga vida eterna."),
   ("Romanos","Romanos",15,13,13,"Que Dios, fuente de esperanza, te llene de alegría y paz al confiar en Él.")])

t("crisis", "Necesitas ayuda ahora", ["suicid","quitarme la vida","matarme","no quiero vivir","quiero morir","morirme","hacerme dano","cortarme","acabar con todo","no vale la pena vivir"],
  "Tu vida es muy valiosa para Dios y para nosotros. Por favor, no estés solo con esto: busca ayuda ahora mismo.",
  [("Salmos","Salmos",34,18,18,"Dios está muy cerca de quienes tienen el corazón roto y rescata a los que se sienten aplastados por dentro."),
   ("Jeremías","Jeremías",29,11,11,"Dios tiene pensamientos de paz para ti, no de mal, para darte el final que esperas."),
   ("Salmos","Salmos",139,14,14,"Dios te formó con cuidado: Sus obras son maravillosas, y tú eres una de ellas.")])
