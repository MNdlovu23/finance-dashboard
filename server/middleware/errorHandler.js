// Catch any errors passed via next(err) and returns a clean JSON response
const errorHandler = (err, req, res, next) =>{
    console.error(err.stack)
res.status(err.status || 500).json({
    error:err.message || "Internal server error"

})
}

module.exports = errorHandler