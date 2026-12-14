/** Datos del sitio para Google y para compartir en redes. */
export const SITE_NAME = "Refugio de Vida";
export const SITE_DESCRIPTION =
  "Red social cristiana: comparte pensamientos y testimonios, lee la Biblia completa, recibe versículos según lo que vives, consejería bíblica y juegos cristianos.";

/**
 * Dirección pública del sitio. Si en Vercel se define NEXT_PUBLIC_SITE_URL (por ejemplo, un dominio propio), se usa esa.
 * Si no, Vercel informa sola la dirección de producción (.vercel.app).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Código de verificación de Google Search Console (etiqueta meta "google-site-verification"). */
export const GOOGLE_VERIFICATION = "";
