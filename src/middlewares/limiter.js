import rateLimit from "express-rate-limit";

const limiterTarefas = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    message: {
        status: 429,
        message: "muitas solicitações, tente novamente em alguns minutos"
    }
});

const limiterUsuarios = rateLimit({
    windowMs: 30 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    handler: (req, res, next, options) => {
        res.status(options.statusCode).json({
            status: options.statusCode,
            message: "você fez muitas tentativas espere um tempo"
        });
    }
});

export { limiterTarefas, limiterUsuarios };