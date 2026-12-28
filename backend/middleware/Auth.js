export const auth = (req, res, next) => {
  try {
    console.log('auth middleware called')
    next()
  } catch (error) {
    console.log(error)
  }
}
