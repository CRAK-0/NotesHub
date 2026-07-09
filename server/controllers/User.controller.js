const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const fields = [username, email, password];

    if (fields.some((field) => field.trim() === "")) {
      // Send error response
      return res.status(400).json({
        message: "All fields are required",
      });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }
    const user = await User.create({
      username,
      email,
      password,
    });
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    return res.status(201).json({
      message: "User registered successfully",
      user,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
