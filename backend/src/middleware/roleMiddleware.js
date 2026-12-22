const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {

        if (
            !req.workspaceMember ||
            !allowedRoles.includes(req.workspaceMember.role)
        ) {
            return res.status(403).json({
                message: "You do not have permission to perform this action"
            });
        }

        next();
    };
};

module.exports = roleMiddleware;