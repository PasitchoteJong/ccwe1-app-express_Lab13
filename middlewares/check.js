export default function checkAuth(req,res,next){
    const token = req.headers.authorization;
    console.log(token);

    if(token === "admin"){
        next();
    } else{
        res.status(401).send("Unauthorized")
    }
    
}