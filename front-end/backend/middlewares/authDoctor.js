import jwt from "jsonwebtoken";

//doctor authenticatioin middleware

const authDoctor = async (req, res, next) => {
  try {
    const {dtoken} = req.headers
    if (!dtoken) {
        return res.json({success: false,message:'Not Auhtorized login again'})
    }
    const token_decode = jwt.verify(dtoken,process.env.JWT_SECRET)

    req.body.docId = token_decode.id

    next()
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Failed to add doctor" });
  }
};

export default authDoctor;
