import JWT from 'jsonwebtoken';
 export async function CreateToken(data) {
    const payload={
    id:data._id,
    name:data.name,
    usertype:data.usertype
    }
    const Token = JWT.sign(payload, process.env.JWT_SECRET,{
        expiresIn:'1h'  //token expires in 1 hour
    })
    return  Token

 } 

 export async function Verify(Token) {
    return JWT.Verify(Token, process.env.JWT_SECRET)
    
 }



