import type { AxiosError } from 'axios';

interface ApiErrorResponse {
  message?: string;
  statusCode?: number;
}

function isAxiosError(error: unknown): error is AxiosError<ApiErrorResponse> {
  return (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    typeof (error as AxiosError).response === 'object'
  );
}

/**
 * Extrae un mensaje de error amigable de una respuesta de Axios.
 * Traduce errores comunes de backend a mensajes comprensibles en español.
 */
export function getApiErrorMessage(
  error: unknown,
  fallback = 'Algo salió mal. Por favor, inténtalo de nuevo en unos minutos.'
): string {
  if (!isAxiosError(error) || !error.response) {
    return 'No pudimos conectar con el servidor. Revisa tu conexión a internet e intenta de nuevo.';
  }

  const status = error.response.status;
  const serverMessage = error.response.data?.message;

  if (typeof serverMessage === 'string' && serverMessage.trim().length > 0) {
    return serverMessage;
  }

  switch (status) {
    case 400:
      return 'Los datos que enviaste no son válidos. Por favor, revísalos e intenta de nuevo.';
    case 401:
      return 'Tu sesión ha expirado o no tienes permiso. Por favor, inicia sesión nuevamente.';
    case 403:
      return 'No tienes permiso para realizar esta acción.';
    case 404:
      return 'No encontramos lo que buscas. Es posible que haya sido eliminado.';
    case 409:
      return 'Ya existe un registro con esta información. Intenta con otros datos.';
    case 422:
      return 'Algunos datos no cumplen las reglas de validación. Revisa los campos resaltados.';
    case 429:
      return 'Has realizado demasiadas solicitudes. Espera un momento e intenta de nuevo.';
    case 500:
    case 502:
    case 503:
    case 504:
      return 'Tuvimos un problema en el servidor. Por favor, inténtalo de nuevo en unos minutos.';
    default:
      return fallback;
  }
}
