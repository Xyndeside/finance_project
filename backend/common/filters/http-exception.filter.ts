import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common'
import { Request, Response } from 'express'

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp()
        const response = ctx.getResponse<Response>()
        const request = ctx.getRequest<Request>()

        let status = HttpStatus.INTERNAL_SERVER_ERROR
        let message = 'Internal server error'
        let error = 'InternalServerError'

        if (exception instanceof HttpException) {
            status = exception.getStatus()
            const excRes = exception.getResponse()
            if (typeof excRes === 'string') {
                message = excRes
            } else if (typeof excRes === 'object' && excRes['message']) {
                message = Array.isArray(excRes['message']) ? excRes['message'].join(', ') : excRes['message']
                error = excRes['error'] || exception.name
            }
        }

        response.status(status).json({
            statusCode: status,
            error,
            message,
            timestamp: new Date().toISOString(),
            path: request.url,
        })
    }
}