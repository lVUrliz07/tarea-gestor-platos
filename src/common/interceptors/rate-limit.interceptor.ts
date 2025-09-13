import { Injectable, NestInterceptor, ExecutionContext, CallHandler, HttpException, HttpStatus } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RateLimitInterceptor implements NestInterceptor {
  private readonly requests = new Map<string, { count: number; resetTime: number }>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(private readonly configService: ConfigService) {
    this.maxRequests = parseInt(this.configService.get<string>('REQUESTS_PER_WINDOW') || '100', 10);
    this.windowMs = parseInt(this.configService.get<string>('WINDOW_MS') || '900000', 10); // 15 minutes by default
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (process.env.NODE_ENV === 'test') {
      return next.handle();
    }

    const request = context.switchToHttp().getRequest();
    const ip = request.ip || request.connection.remoteAddress;
    const now = Date.now();

    // Clean up old entries
    this.cleanupOldEntries(now);

    // Get or create rate limit info for this IP
    const rateLimitInfo = this.requests.get(ip) || { count: 0, resetTime: now + this.windowMs };

    // Check if we need to reset the counter
    if (now > rateLimitInfo.resetTime) {
      rateLimitInfo.count = 0;
      rateLimitInfo.resetTime = now + this.windowMs;
    }

    // Increment the request count
    rateLimitInfo.count++;
    this.requests.set(ip, rateLimitInfo);

    // Set rate limit headers
    const response = context.switchToHttp().getResponse();
    response.setHeader('X-RateLimit-Limit', this.maxRequests);
    response.setHeader('X-RateLimit-Remaining', Math.max(0, this.maxRequests - rateLimitInfo.count));
    response.setHeader('X-RateLimit-Reset', Math.ceil(rateLimitInfo.resetTime / 1000));

    // Check if rate limit is exceeded
    if (rateLimitInfo.count > this.maxRequests) {
      const retryAfter = Math.ceil((rateLimitInfo.resetTime - now) / 1000);
      response.setHeader('Retry-After', retryAfter);
      throw new HttpException(
        {
          statusCode: HttpStatus.TOO_MANY_REQUESTS,
          message: 'Rate limit exceeded',
          retryAfter,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    return next.handle().pipe(
      tap(() => {
        // Decrement the counter when the request is complete
        const currentInfo = this.requests.get(ip);
        if (currentInfo && currentInfo.count > 0) {
          currentInfo.count--;
          this.requests.set(ip, currentInfo);
        }
      }),
    );
  }

  private cleanupOldEntries(now: number): void {
    for (const [ip, info] of this.requests.entries()) {
      if (now > info.resetTime + this.windowMs) {
        this.requests.delete(ip);
      }
    }
  }
}
