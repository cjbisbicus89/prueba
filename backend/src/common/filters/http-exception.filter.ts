import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { Request, Response } from 'express';

interface ValidationErrorResponse {
  statusCode: number;
  message: string | string[];
  error: string;
}

function hasMessage(response: string | object): response is ValidationErrorResponse {
  return typeof response === 'object' && response !== null && 'message' in response;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: number;
    let message: string;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      const rawMessage = hasMessage(exceptionResponse) ? exceptionResponse.message : exception.message;
      message = Array.isArray(rawMessage) ? rawMessage.join('. ') : rawMessage;

      if (
        status === 400 &&
        message.includes('property should not exist')
      ) {
        message =
          'Enviamos información que no esperábamos. Por favor, recarga la página e intenta de nuevo.';
      }
    } else {
      status = 500;
      message = 'Ocurrió un error inesperado. Inténtalo de nuevo.';
    }

    response.status(status).json({
      statusCode: status,
      message,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
