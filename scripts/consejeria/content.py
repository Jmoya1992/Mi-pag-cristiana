# Consejería bíblica. Cada tema: título, escena (imagen), introducción, versículos (citas RVR1960),
# secciones de pasos, oración y nota de ayuda. Las citas usan nombres comunes (Juan, Mateo...).
C = []
def c(slug, title, scene, intro, verses, sections, prayer, help=None):
    C.append(dict(slug=slug, title=title, scene=scene, intro=intro, verses=verses,
                  sections=sections, prayer=prayer, help=help))

c("depresion-y-tristeza", "Depresión y tristeza", "amanecer",
  "La tristeza profunda no significa que te falte fe. Grandes hombres de la Biblia, como David y el profeta Elías, pasaron por días tan oscuros que quisieron rendirse, y Dios no los rechazó: se acercó a ellos con cuidado y ternura.",
  [("Salmos",34,18,18), ("Salmos",42,5,5), ("1 Reyes",19,4,5), ("Isaías",61,3,3), ("Mateo",11,28,29)],
  [("Cómo enfrentarlo", [
     "Dile a Dios exactamente cómo te sientes. Los Salmos están llenos de oraciones honestas; no necesitas palabras bonitas.",
     "No te aísles. Cuéntale a una persona de confianza o a tu pastor lo que estás viviendo.",
     "Cuida tu cuerpo: descansa, come a tus horas y sal a caminar a la luz del día. Dios cuidó primero el cuerpo cansado de Elías: le dio comida y sueño.",
     "Lee cada día un versículo corto y escríbelo donde lo veas.",
     "Busca ayuda de un médico o psicólogo. La depresión es una condición de salud que tiene tratamiento, y pedir ayuda no es falta de fe."])],
  "Señor, hoy me siento sin fuerzas. Tú prometiste estar cerca de los quebrantados de corazón. Abrázame, dame descanso y ayúdame a ver tu luz otra vez. Pon a mi lado personas que me acompañen. En el nombre de Jesús, amén.",
  "Si piensas en hacerte daño o en quitarte la vida, busca ayuda ahora mismo: llama al número de emergencias de tu país o pide a alguien de confianza que se quede contigo.")

c("el-amor-de-dios", "El amor de Dios", "cielo-dorado",
  "Dios no te ama por lo que haces, sino por quien Él es. Su amor no depende de tu pasado ni de tus logros: te buscó primero y nada puede separarte de Él.",
  [("Juan",3,16,16), ("Romanos",5,8,8), ("Romanos",8,38,39), ("Jeremías",31,3,3), ("Sofonías",3,17,17), ("1 Juan",4,10,10)],
  [("Cómo vivirlo", [
     "Recíbelo como un regalo. No tienes que ganarte el amor de Dios; solo creerlo y aceptarlo.",
     "Lee la parábola del hijo pródigo en Lucas 15:11-32. Así corre el Padre a abrazarte cuando vuelves.",
     "Cuando sientas que no vales nada, repite: «Dios me amó primero».",
     "Deja que Su amor se note en cómo tratas a los demás, sobre todo a quien más te cuesta."])],
  "Padre, gracias porque me amaste cuando yo todavía estaba lejos de ti. Ayúdame a creer que tu amor es para mí, a descansar en él y a amar a otros como tú me amas. En el nombre de Jesús, amén.")

c("vicios", "Vicios y adicciones", "camino",
  "Un vicio promete alivio, pero termina atando. Jesús vino a darte libertad verdadera. Nadie sale solo de una adicción, pero con Dios y con ayuda sí se puede salir.",
  [("1 Corintios",10,13,13), ("Juan",8,36,36), ("Gálatas",5,1,1), ("1 Corintios",6,12,12), ("2 Corintios",5,17,17)],
  [("Pasos para salir", [
     "Reconoce el problema sin excusas, delante de Dios y de ti mismo.",
     "Cuéntaselo a alguien de confianza que te acompañe y te pregunte cómo vas.",
     "Identifica qué te lleva a caer (lugares, personas, horarios, emociones) y aléjate de eso.",
     "Busca ayuda: tu iglesia, un grupo de apoyo o un profesional. Con el alcohol y algunas drogas, dejarlo de golpe puede ser peligroso, así que consulta a un médico.",
     "Si recaes, no te rindas. Levántate, pide perdón y vuelve a empezar: la gracia de Dios es nueva cada mañana."])],
  "Señor Jesús, no puedo con esto solo. Rompe las cadenas que me atan. Dame fuerzas para decir que no, sabiduría para alejarme de lo que me hace daño y personas que me ayuden. Quiero ser libre en ti. Amén.")

c("pecado", "Pecado y culpa", "lago",
  "Todos hemos fallado a Dios. El pecado nos aleja de Él y nos llena de culpa, pero la buena noticia es que en Jesús hay perdón completo para quien se arrepiente de corazón.",
  [("Romanos",3,23,23), ("Romanos",6,23,23), ("Proverbios",28,13,13), ("1 Juan",1,9,9), ("Salmos",51,10,10), ("Romanos",8,1,1)],
  [("Cómo volver a Dios", [
     "Reconoce tu pecado con sinceridad, sin culpar a otros.",
     "Arrepiéntete: no es solo sentir pena, es decidir cambiar de dirección con la ayuda de Dios.",
     "Confiésalo a Dios y recibe Su perdón. Él es fiel para perdonarte.",
     "Si dañaste a alguien, pide perdón y repara lo que puedas.",
     "No vivas cargando culpa por lo que Dios ya perdonó. Camina como una persona nueva."])],
  "Dios mío, reconozco que he pecado contra ti. Perdóname por la sangre de Jesús. Crea en mí un corazón limpio y renueva un espíritu recto dentro de mí. Ayúdame a vivir agradándote. Amén.")

c("el-perdon", "El perdón", "cielo-dorado",
  "El perdón tiene dos caras, y las dos sanan el alma: recibir el perdón de Dios por lo que hiciste, y perdonar a quien te hizo daño. Jesús nos perdonó primero, y por eso podemos perdonar, aunque cueste.",
  [("1 Juan",1,9,9), ("Salmos",103,12,12), ("Efesios",4,32,32), ("Colosenses",3,13,13), ("Mateo",6,14,15), ("Mateo",18,21,22), ("Romanos",12,19,19)],
  [("Recibir el perdón de Dios", [
     "Reconoce delante de Dios lo que hiciste, con tus propias palabras y sin excusas.",
     "Cree Su promesa: si confiesas tu pecado, Él es fiel y justo para perdonarte. No depende de cómo te sientas.",
     "Si dañaste a alguien, pídele perdón y repara lo que puedas, sin exigir que te perdone de inmediato.",
     "Cuando la culpa vuelva, recuerda que Dios ya alejó tu pecado de ti como el oriente del occidente. Perdónate también tú."]),
   ("Perdonar a quien te hirió", [
     "Sé honesto con Dios sobre tu dolor. Puedes contarle cuánto te dolió antes de decidir perdonar.",
     "Perdonar es una decisión, no un sentimiento. Di en oración: «Señor, decido perdonar a esta persona», aunque todavía duela.",
     "Entrega la justicia a Dios. Soltar la venganza no es dejar ganar al otro; es dejar de cargar algo que te está dañando a ti.",
     "Ora por esa persona. Al principio puede costar mucho, pero con el tiempo ablanda el corazón.",
     "Si el rencor vuelve, perdona otra vez. Jesús habló de setenta veces siete: el perdón a veces es un camino, no un solo momento."]),
   ("Lo que el perdón no es", [
     "No es decir que lo que pasó estuvo bien, ni olvidar como si nada hubiera ocurrido.",
     "No es volver a confiar de inmediato. La confianza se reconstruye con el tiempo y con hechos.",
     "No te obliga a seguir en un lugar donde te hacen daño. Puedes perdonar y, al mismo tiempo, poner límites y protegerte."])],
  "Padre, gracias por perdonarme en Cristo cuando yo no lo merecía. Limpia mi corazón de toda culpa. Hoy también decido perdonar a quien me hirió; tú conoces mi dolor. Quita de mí el rencor, sana mis heridas y dame tu paz. En el nombre de Jesús, amén.",
  "Si sufres maltrato o abuso, perdonar no significa quedarte en peligro. Busca un lugar seguro y pide ayuda a personas de confianza o a las autoridades.")

c("enfermedades", "Enfermedades", "jardin",
  "La enfermedad nos hace sentir frágiles, pero no estamos solos en ella. Dios cuida del enfermo, escucha la oración y da fuerzas para cada día, sea cual sea el diagnóstico.",
  [("Salmos",41,3,3), ("Santiago",5,14,15), ("Isaías",43,2,2), ("Salmos",73,26,26), ("2 Corintios",4,16,17)],
  [("Cómo enfrentarlo", [
     "Ora y pide oración. La Biblia invita a llamar a los ancianos de la iglesia para que oren por el enfermo.",
     "Sigue las indicaciones de tus médicos. La fe y la medicina no se oponen; Lucas, el que escribió un evangelio, era médico.",
     "Habla de tus miedos con Dios y con tu familia; no los cargues en silencio.",
     "Si cuidas a un enfermo, acompaña con presencia, paciencia y oración. Cuida también tu propio descanso.",
     "Guarda la esperanza: Dios está contigo hoy y tiene preparada una vida eterna sin dolor."])],
  "Señor, tú eres mi sanador. Pon tu mano sobre mi cuerpo, guía a los médicos y dame paz en medio de la incertidumbre. Si debo pasar por el fuego, que sea contigo a mi lado. Amén.")

c("infidelidad", "Infidelidad", "noche-estrellada",
  "La infidelidad es romper la confianza y el compromiso en una relación de pareja: mentiras, relaciones a escondidas, coqueteos o conversaciones íntimas con otra persona, incluso sin llegar a lo físico. Duele mucho, pero Dios puede sanar el corazón herido y transformar al que falló.",
  [("Proverbios",4,23,23), ("Salmos",55,12,13), ("Salmos",147,3,3), ("Efesios",4,31,32), ("Hebreos",13,4,4)],
  [("Si fuiste traicionado", [
     "Tu dolor es real; no lo minimices. Llévalo a Dios con honestidad.",
     "No tomes decisiones grandes en medio de la ira. Busca consejo pastoral o profesional.",
     "Perdonar es soltar el deseo de venganza, pero no significa confiar de inmediato ni aceptar abuso. La confianza se reconstruye con tiempo y hechos."]),
   ("Si fuiste tú quien falló", [
     "Termina por completo la relación oculta y corta el contacto.",
     "Confiesa a Dios y asume la verdad sin culpar a tu pareja.",
     "Sé transparente y paciente: rinde cuentas y acepta acompañamiento pastoral."])],
  "Señor, sana este corazón herido. Danos verdad, humildad y perdón. Si es tu voluntad, restaura esta relación; y en todo, guárdanos cerca de ti. Amén.")

c("adulterio", "Adulterio", "amanecer-mar",
  "El adulterio es tener relaciones sexuales con alguien que no es tu esposo o esposa. La Biblia lo trata con seriedad porque rompe el pacto del matrimonio, pero también muestra que Jesús no vino a condenar, sino a perdonar y a decir: «vete, y no peques más».",
  [("Éxodo",20,14,14), ("Mateo",5,27,28), ("Hebreos",13,4,4), ("Proverbios",6,32,32), ("Juan",8,10,11)],
  [("Si cometiste adulterio", [
     "Termina la relación hoy mismo y corta todo contacto.",
     "Confiésalo a Dios con arrepentimiento sincero. Él perdona al que se humilla.",
     "Busca a un pastor o consejero que te acompañe a enfrentar la verdad con tu cónyuge.",
     "La restauración es posible, pero lleva tiempo, transparencia y mucha paciencia."]),
   ("Si tu cónyuge cometió adulterio", [
     "No es tu culpa. Tu valor no depende de lo que hizo otra persona.",
     "Cuida tu salud: consulta a un médico.",
     "Jesús habló de este tema en Mateo 19:9. Toma las decisiones sobre tu matrimonio sin prisa, en oración y con consejo pastoral."])],
  "Dios santo, hemos roto lo que tú uniste. Ten misericordia de nosotros. Sana las heridas, limpia los corazones y guíanos en lo que debemos hacer. Amén.")

c("fornicacion", "Fornicación", "montanas",
  "La fornicación es tener relaciones sexuales fuera del matrimonio. Dios creó la sexualidad como un regalo bueno para disfrutarse dentro del matrimonio. Vivir en pureza no es fácil, pero es posible con Su ayuda, y si ya caíste, hay perdón y un nuevo comienzo.",
  [("1 Corintios",6,18,20), ("1 Tesalonicenses",4,3,4), ("2 Timoteo",2,22,22), ("Salmos",119,9,9), ("Hebreos",13,4,4)],
  [("Cómo vivir en pureza", [
     "Decide tus límites antes del momento de la tentación, no durante.",
     "Evita estar a solas en lugares o situaciones que te pongan en riesgo.",
     "Rodéate de amigos que compartan tu fe y te animen.",
     "Si ya tuviste relaciones fuera del matrimonio, confiésalo a Dios, recibe Su perdón y empieza de nuevo.",
     "Si hay un embarazo o una situación difícil, no estás solo: busca apoyo en tu iglesia y en tu familia."])],
  "Señor, quiero honrarte con mi cuerpo. Perdóname por lo que hice fuera de tu voluntad. Dame dominio propio, valor para huir de la tentación y un corazón limpio. Amén.")

c("masturbacion", "Masturbación", "pradera",
  "La Biblia no menciona la masturbación de forma directa, y hay cristianos que la ven de maneras distintas. Lo que sí enseña con claridad es a cuidar los pensamientos, a no dejarse dominar por la lujuria y a ejercer dominio propio. Este tema produce mucha vergüenza, pero Dios no te rechaza: te acompaña a crecer.",
  [("Mateo",5,28,28), ("1 Corintios",6,19,20), ("Filipenses",4,8,8), ("Gálatas",5,22,23), ("Romanos",8,1,1)],
  [("Pasos prácticos", [
     "Aléjate de la pornografía: instala filtros en tus dispositivos y no uses el celular en la cama.",
     "Identifica los momentos de riesgo, como el aburrimiento, la soledad, el estrés o la noche, y prepara un plan para cada uno.",
     "Llena tu mente de cosas buenas: la Palabra, música que edifique y actividad física.",
     "Comparte tu lucha con alguien de confianza y del mismo sexo que ore por ti.",
     "Si caes, no te hundas en la culpa. Levántate, pide perdón y sigue adelante.",
     "Si se ha vuelto algo compulsivo, busca ayuda pastoral o profesional."])],
  "Señor, te entrego mis pensamientos y mi cuerpo. Líbrame de la lujuria y de la vergüenza. Dame dominio propio y llena mi mente de lo que es puro y bueno. Gracias porque en Cristo no hay condenación. Amén.")

c("ateismo", "Ateísmo", "noche-estrellada",
  "Muchas personas dudan de que Dios exista, y sus preguntas merecen respeto. La Biblia no esquiva esas preguntas: señala la creación, la conciencia y, sobre todo, a Jesús resucitado, y nos pide responder con mansedumbre, no con discusiones.",
  [("Salmos",19,1,1), ("Romanos",1,20,20), ("Romanos",2,14,15), ("Hechos",17,26,27), ("1 Corintios",15,3,6), ("Juan",20,27,29), ("Hebreos",11,6,6), ("1 Pedro",3,15,15)],
  [("Lo que la Biblia responde", [
     "La creación: el orden y la belleza del universo apuntan a un Creador (Salmos 19:1; Romanos 1:20).",
     "La conciencia: todos llevamos dentro un sentido del bien y del mal que no inventamos nosotros (Romanos 2:14-15).",
     "La resurrección: el cristianismo se basa en un hecho histórico que se puede investigar. Jesús resucitó y fue visto por más de quinientas personas (1 Corintios 15:3-6).",
     "La búsqueda: Dios no está lejos de nadie, y quien lo busca con sinceridad lo encuentra (Hechos 17:27; Hebreos 11:6)."]),
   ("Cómo hablar con alguien que no cree", [
     "Escucha primero. Pregunta qué lo llevó a dejar de creer; muchas veces hay una herida detrás.",
     "Responde con mansedumbre y respeto, como pide 1 Pedro 3:15. No se trata de ganar una discusión.",
     "Comparte lo que Dios ha hecho en tu vida. Un testimonio sincero tiene mucho peso.",
     "Invítalo a leer por sí mismo el Evangelio de Juan.",
     "Ora por esa persona y sé paciente: la fe es obra de Dios, no de nuestros argumentos."]),
   ("Si eres tú quien duda", [
     "Dudar no te aleja de Dios. Tomás dudó y Jesús le mostró sus heridas, en lugar de rechazarlo (Juan 20:27-29).",
     "Lleva tus preguntas a Dios con honestidad y búscalo de verdad.",
     "Conversa con un pastor o un creyente maduro que te escuche sin juzgarte."])],
  "Dios, si estás ahí, muéstrate a mí. Quiero conocer la verdad. Abre mis ojos y mi corazón, y ayúdame a encontrarte. Y a los que creemos, danos amor y paciencia para responder con respeto. Amén.")
