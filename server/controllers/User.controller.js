import User from "../models/User.model.js";

const generateAccessTokensAndRefreshTokens = async (userId) => {
  const user = await User.findById(userId);

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  user.refreshToken = refreshToken;

  await user.save({
    validateBeforeSave: false,
  });
  return { accessToken, refreshToken };
};

const options = {
  httpOnly: true,
  secure: true,
};
const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const fields = [username, email, password];

    if (fields.some((field) => !field || field.trim() === "")) {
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

    const { accessToken, refreshToken } =
      await generateAccessTokensAndRefreshTokens(user._id);

    const createdUser = await User.findById(user._id).select(
      "-password -refreshToken",
    );

    return res
      .status(201)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json({
        message: "User registered successfully",
        user: createdUser,
        accessToken,
        refreshToken,
      });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const fields = [email, password];

    if (fields.some((fields) => fields.trim() === "")) {
      return res.status(400).json({
        message: "Email and Password is required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "Invailid Email and Password",
      });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invailid Email and Password",
      });
    }

    const { accessToken, refreshToken } =
      await generateAccessTokensAndRefreshTokens(user._id);

    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json({
        message: "Login successfull !!",
        user,
      });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

const getCurrentUser = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
};

const logoutUser = async (req, res) => {
  try {
    await User.findByIdAndUpdate(
      req.user._id,
      {
        $unset: {
          refreshToken: 1,
        },
      },
      {
        new: true,
      },
    );

    return res
      .status(200)
      .clearCookie("accessToken", options)
      .clearCookie("refreshToken", options)
      .json({
        message: "Logout successful !!",
      });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
export { registerUser, loginUser, getCurrentUser, logoutUser };
