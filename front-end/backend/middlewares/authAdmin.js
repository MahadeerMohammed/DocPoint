import jwt from "jsonwebtoken";

//admin authenticatioin middleware

const authAdmin = async (req, res, next) => {
  try {
    const {atoken} = req.headers
    if (!atoken) {
        return res.json({success: false,message:'Not Auhtorized login again'})
    }
    const token_decode = jwt.verify(atoken,process.env.JWT_SECRET)

    if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
        return res.json({success: false,message:'Not Auhtorized login again'})
    }

    next()
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Failed to add doctor" });
  }
};

export default authAdmin;
