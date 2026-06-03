export default function logger(req, res, next) {
    const timeStamp = new Date().toISOString();
    const method = req.method;
    const path = req.path;

    console.log(`[${timeStamp}] ${method} ${path}`);
    next();
}