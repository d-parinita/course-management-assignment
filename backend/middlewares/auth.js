import jwt from 'jsonwebtoken'

export const isSignedIn = async (req, res, next) => {
    try {
        const token = req.headers.authorization ? req.headers.authorization.split(" ")[1] : null;
        const decodedData = jwt.verify(token, process.env.SECRET);        
        req.userId = decodedData?.id; 
        next();
    } catch (error) {
        res.status(401).json({ message: "Unauthenticated" });
    }
};