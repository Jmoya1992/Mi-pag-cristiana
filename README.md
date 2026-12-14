# Refugio de Vida

El proyecto es crear una pagina Cristiana para que sea de ayuda a todo aquel que necesite un guía y todo aquel que este pasando un problema sea acudiendo a la pagina y refugiarse en Dios.

Red social cristiana: cualquiera lee los pensamientos y testimonios sin registrarse; quien se registra puede publicar con su nombre o como anónimo, con foto o con la inicial de su nombre.

## Tecnología (gratis para empezar)
- **Next.js**: la página web.
- **Supabase**: cuentas de usuario, base de datos y fotos.
- **Vercel**: publica la página en internet.
- **GitHub**: guarda el código.

## Seguridad incluida
- Solo usuarios registrados publican; cada uno solo borra o edita lo suyo.
- Las publicaciones anónimas nunca revelan al autor, ni siquiera en los datos internos que recibe el navegador.
- Fotos: solo JPG, PNG o WEBP, máximo 2 MB; cada usuario solo puede subir a su propia carpeta.
- Confirmación de correo al registrarse (activada por defecto en Supabase).
- Moderación automática: publicaciones y nombres con insultos o groserías se bloquean en la base de datos (lista editable en Supabase > Table Editor > `banned_words`).
- Fotos de perfil revisadas en el navegador con NSFW.js antes de subirse: se rechazan las obscenas.
- Botón "Reportar": con 3 reportes la publicación se oculta sola.

## Funciones
- Muro de "Pensamientos de fe": cada publicación es una nube con una frase destacada; al hacer clic se lee completa.
- "¿Cuál es tu necesidad?": chat que pregunta "¿Cómo te sientes hoy?" y responde con versículos de la Reina-Valera 1960 y una explicación "en palabras de hoy" escrita para el sitio (ver `scripts/versiculos/`). Gratis: no usa IA ni servicios externos.
- Menú lateral (en celular, botón ☰).
- "La voz de Dios" (Biblia): Reina-Valera 1909 completa, edición normalizada de iglesianazaret/biblia-reina-valera-1909-base-datos-sql (dominio público), en `public/biblia/rv1909/` (ver `scripts/biblia/`).
- Consejería: 10 temas con versículos, pasos, oración e ilustraciones de paz propias (editar en `scripts/consejeria/content.py`).
- Juegos cristianos: adivina el personaje, adivina el versículo, completa el versículo e identifica al personaje (editar en `scripts/juegos/content.py`).
- Mensaje del día: arriba del muro, cambia cada día (60 versículos RV1909 con su contexto), con imagen para copiar, descargar o compartir y marca de agua "Refugio de Vida" (editar en `scripts/mensaje-diario/content.py`).
- Las publicaciones nuevas aparecen solas cada 20 segundos, ordenadas de la más reciente a la más antigua.

## Puesta en marcha
1. **GitHub**: crear cuenta en github.com y conectarla a Claude (Claude sube el código).
2. **Supabase**: crear cuenta en supabase.com → New project (región más cercana, guardar la contraseña de la base de datos).
   - Menú **SQL Editor** → New query → pegar todo `supabase/schema.sql` → **Run**. Se puede ejecutar varias veces sin error.
   - Si una ejecución anterior quedó a medias, ejecutar primero `supabase/reset.sql` (borra las tablas; solo mientras no haya datos reales).
   - Desactivar el traductor del navegador en supabase.com: si traduce el código, la base de datos no lo entiende.
   - Menú **Project Settings → API**: copiar **Project URL** y la clave pública (**Publishable key** o **anon public**). Nunca usar la clave `secret` / `service_role`.
3. **Vercel**: crear cuenta en vercel.com con "Continue with GitHub" → **Add New → Project** → importar `Mi-pag-cristiana`.
   - En **Environment Variables** agregar:
     - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = clave pública
   - **Deploy**. Vercel entrega la dirección (por ejemplo `refugio-de-vida.vercel.app`).
4. **Supabase → Authentication → URL Configuration**: en **Site URL** pegar la dirección de Vercel → Save (así el enlace del correo de confirmación lleva a la página).

## Probar en la computadora (opcional)
```bash
cp .env.example .env.local   # y completar los dos valores
npm install
npm run dev                  # abrir http://localhost:3000
```

## Límites del plan gratuito
- Supabase pausa el proyecto tras 7 días sin visitas (se reactiva desde su panel).
- El correo incluido de Supabase envía pocos mensajes por hora; con más usuarios conviene configurar un servicio de correo propio (SMTP).
