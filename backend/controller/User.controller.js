import { userModel } from '../model/User.model.js'
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body
    const checkExistingUser = await userModel.findOne({ email })
    if (checkExistingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }

    const newUser = new userModel({ name, email, password })
    await newUser.save()
    res
      .status(201)
      .json({ message: 'User registered successfully', user: newUser })
  } catch (error) {
    console.log(error)
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req?.body
    let isExit = await userModel.findOne({
      email
    })
    console.log('isExit', isExit)

    if (isExit == null || isExit.length == 0) {
      return res.status(400).json({ message: 'please signup first!!' })
    }

    console.log('test response', { message: 'login success', email, password })

    return res.status(200).json({ message: 'login success', email, password })

    // res.send('User logged in successfully')
  } catch (error) {
    console.log(error)
  }
}

//getAll users
export const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find()
    console.log('users', users)
    res.status(200).json({ users })
  } catch (error) {
    console.log(error)
  }
}

//delete user
export const delUser = async (req, res) => {
  try {
  } catch (error) {
    console.log(error)
  }
}
