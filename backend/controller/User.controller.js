import { userModel } from '../model/User.model.js'
 export  const registerUser = async (req, res) => {
  try {
    const {name, email, password} = req.body
    const checkExistingUser = await userModel.findOne({email})
    if (checkExistingUser) {
      return res.status(400).json({message: 'User already exists'})
    }

    const newUser = new userModel({name, email, password})
    await newUser.save()
    res.send('User registered successfully')
  } catch (error) {
    console.log(error)
  }
}

export  const login = async (req, res) => {
  try {
    res.send('User logged in successfully')
  } catch (error) {
    console.log(error)
  }
}
