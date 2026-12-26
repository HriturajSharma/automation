import { clientModel } from "../model/Client.model.js"

export const clientRegister = async (req, res) => {
  const { name, email, projectName, projectDescription, BillingAmount } =
    req.body
  console.log(req.body)
  try {
    const newClient = new clientModel({
      name,
      email,
      projectName,
      projectDescription,
      BillingAmount
    })
    
    await newClient.save()
    res.status(201).json({ message: 'Client registered successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Error registering client', error })
  }
}
