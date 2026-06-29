import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
    const jwtSecret = process.env.JWT_SECRET;
    const jwtExpiresIn = process.env.JWT_EXPIRES_IN || "1d";

    if (!adminEmail || !adminPasswordHash || !jwtSecret) {
      return res.status(500).json({
        success: false,
        message: "Admin authentication is not configured on the server.",
      });
    }

    const cleanedEmail = String(email || "")
      .trim()
      .toLowerCase();
    const cleanedPassword = String(password || "");

    if (!cleanedEmail || !cleanedPassword) {
      return res.status(400).json({
        success: false,
        message: "Please enter admin email and password.",
      });
    }

    const isEmailValid = cleanedEmail === adminEmail.toLowerCase();
    const isPasswordValid = await bcrypt.compare(
      cleanedPassword,
      adminPasswordHash,
    );

    if (!isEmailValid || !isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin email or password.",
      });
    }

    const token = jwt.sign({ email: adminEmail }, jwtSecret, {
      expiresIn: jwtExpiresIn,
    });

    return res.status(200).json({
      success: true,
      message: "Admin login successful.",
      token,
      admin: {
        email: adminEmail,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Admin login failed. Please try again later.",
    });
  }
};
