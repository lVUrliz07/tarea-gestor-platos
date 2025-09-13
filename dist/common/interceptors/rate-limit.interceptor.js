"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimitInterceptor = void 0;
const common_1 = require("@nestjs/common");
const operators_1 = require("rxjs/operators");
const config_1 = require("@nestjs/config");
let RateLimitInterceptor = class RateLimitInterceptor {
    constructor(configService) {
        this.configService = configService;
        this.requests = new Map();
        this.maxRequests = parseInt(this.configService.get('REQUESTS_PER_WINDOW') || '100', 10);
        this.windowMs = parseInt(this.configService.get('WINDOW_MS') || '900000', 10);
    }
    intercept(context, next) {
        if (process.env.NODE_ENV === 'test') {
            return next.handle();
        }
        const request = context.switchToHttp().getRequest();
        const ip = request.ip || request.connection.remoteAddress;
        const now = Date.now();
        this.cleanupOldEntries(now);
        const rateLimitInfo = this.requests.get(ip) || { count: 0, resetTime: now + this.windowMs };
        if (now > rateLimitInfo.resetTime) {
            rateLimitInfo.count = 0;
            rateLimitInfo.resetTime = now + this.windowMs;
        }
        rateLimitInfo.count++;
        this.requests.set(ip, rateLimitInfo);
        const response = context.switchToHttp().getResponse();
        response.setHeader('X-RateLimit-Limit', this.maxRequests);
        response.setHeader('X-RateLimit-Remaining', Math.max(0, this.maxRequests - rateLimitInfo.count));
        response.setHeader('X-RateLimit-Reset', Math.ceil(rateLimitInfo.resetTime / 1000));
        if (rateLimitInfo.count > this.maxRequests) {
            const retryAfter = Math.ceil((rateLimitInfo.resetTime - now) / 1000);
            response.setHeader('Retry-After', retryAfter);
            throw new common_1.HttpException({
                statusCode: common_1.HttpStatus.TOO_MANY_REQUESTS,
                message: 'Rate limit exceeded',
                retryAfter,
            }, common_1.HttpStatus.TOO_MANY_REQUESTS);
        }
        return next.handle().pipe((0, operators_1.tap)(() => {
            const currentInfo = this.requests.get(ip);
            if (currentInfo && currentInfo.count > 0) {
                currentInfo.count--;
                this.requests.set(ip, currentInfo);
            }
        }));
    }
    cleanupOldEntries(now) {
        for (const [ip, info] of this.requests.entries()) {
            if (now > info.resetTime + this.windowMs) {
                this.requests.delete(ip);
            }
        }
    }
};
exports.RateLimitInterceptor = RateLimitInterceptor;
exports.RateLimitInterceptor = RateLimitInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], RateLimitInterceptor);
//# sourceMappingURL=rate-limit.interceptor.js.map