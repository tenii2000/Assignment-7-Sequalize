import { UserModel } from "../../DB/model/user.model.js"
//1. Create a new user (using build and save) (make sure that the email does not exist before) 
export const signup = async (inputs) => {
    const { name, email, password } = inputs
    const emailExist = await UserModel.findOne({ where: { email } })
    if (emailExist) {
        throw new Error("Email is already exist")
    }
    const user = UserModel.build({ name, email, password });
    await user.save()
    return user

}
//2. Create or update based on PK and use skip validation option.
export const createORUpdateUser = async(inputs)=>{
    const user = await  UserModel.upsert({id:inputs.params.id,...inputs.body},{validate:false})
    return user

}

//3. Write an API endpoint to find a user by their email address
export const getUserByEmail=async (email)=>{
    const user = await UserModel.findOne({where:{email}})
    if(!user){
        throw new Error("User not found")
    }
    return user
}
//4. Retrieve a user by their PK, excluding the “role” field from the response
export const getUserBy_PK = async(id)=>{
    const user = await  UserModel.findByPk(id,{attributes: { exclude: ["role"] }
  })
    return user

}


