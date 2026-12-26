import mongoose from 'mongoose'

const clientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    //   profilePicture:{
    //     type: String,
    //     default: ''
    //   },
    projectName: {
      type: String,
      required: true
    },
    projectDescription: {
      type: String,
      required: true
    },
    BillingAmount: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
)
export const clientModel = mongoose.model('Client', clientSchema)

// export { clientModel }
