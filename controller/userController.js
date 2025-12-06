// register api request
export function registerController(req,res){
    console.log("Inside Register controller");
    const {username,email,password}=req.body 
    res.status(200).json("Request Recieved")

    console.log(username,email,password)
    
   
    
}
// login api
// useredit profile
// admin edit profile