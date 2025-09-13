import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

export class HttpExceptionResponse {
  statusCode: number;
  error: string;
  message: string[] | string;
  path: string;
  method: string;
  timestamp: string;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorMessage: string | object = 'Internal server error';
    let validationErrors: string[] = [];

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const errorResponse = exception.getResponse();
      errorMessage = typeof errorResponse === 'object' 
        ? (errorResponse as any).message || errorResponse
        : errorResponse;
      
      if (Array.isArray(errorMessage)) {
        validationErrors = errorMessage;
        errorMessage = 'Validation failed';
      }
    } else if (exception instanceof Error) {
      errorMessage = exception.message;
      this.logger.error(
        `Unhandled exception: ${exception.message}`,
        exception.stack,
      );
    }

    const errorResponse: HttpExceptionResponse = {
      statusCode: status,
      error: HttpStatus[status],
      message: validationErrors.length > 0 ? validationErrors : 
              (typeof errorMessage === 'string' ? [errorMessage] : errorMessage as string[]),
      path: request.url,
      method: request.method,
      timestamp: new Date().toISOString(),
    };

    response.status(status).json(errorResponse);
  }
}
