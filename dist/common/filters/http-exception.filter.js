"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HttpExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpExceptionFilter = exports.HttpExceptionResponse = void 0;
const common_1 = require("@nestjs/common");
class HttpExceptionResponse {
}
exports.HttpExceptionResponse = HttpExceptionResponse;
let HttpExceptionFilter = HttpExceptionFilter_1 = class HttpExceptionFilter {
    constructor() {
        this.logger = new common_1.Logger(HttpExceptionFilter_1.name);
    }
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let errorMessage = 'Internal server error';
        let validationErrors = [];
        if (exception instanceof common_1.HttpException) {
            status = exception.getStatus();
            const errorResponse = exception.getResponse();
            errorMessage = typeof errorResponse === 'object'
                ? errorResponse.message || errorResponse
                : errorResponse;
            if (Array.isArray(errorMessage)) {
                validationErrors = errorMessage;
                errorMessage = 'Validation failed';
            }
        }
        else if (exception instanceof Error) {
            errorMessage = exception.message;
            this.logger.error(`Unhandled exception: ${exception.message}`, exception.stack);
        }
        const errorResponse = {
            statusCode: status,
            error: common_1.HttpStatus[status],
            message: validationErrors.length > 0 ? validationErrors :
                (typeof errorMessage === 'string' ? [errorMessage] : errorMessage),
            path: request.url,
            method: request.method,
            timestamp: new Date().toISOString(),
        };
        response.status(status).json(errorResponse);
    }
};
exports.HttpExceptionFilter = HttpExceptionFilter;
exports.HttpExceptionFilter = HttpExceptionFilter = HttpExceptionFilter_1 = __decorate([
    (0, common_1.Catch)()
], HttpExceptionFilter);
//# sourceMappingURL=http-exception.filter.js.map