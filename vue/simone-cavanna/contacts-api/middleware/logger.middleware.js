const logger = (req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    if (Object.keys(req.params).length > 0) {
        console.log('Params:', req.params);
    }
    if (req.method === 'POST') {
        console.log('Body:', req.body);
    }
    next();
};

module.exports = logger;