import { NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { ConfigService } from '@nestjs/config';
export declare class RateLimitInterceptor implements NestInterceptor {
    private readonly configService;
    private readonly requests;
    private readonly maxRequests;
    private readonly windowMs;
    constructor(configService: ConfigService);
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
    private cleanupOldEntries;
}
