import bcrypt from "bcryptjs";

export const register = async (req, res) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      password: hashedPassword,
      isMfaActive: false,
    });
    console.log("newuser", newUser);
    const savedUser = await newUser.save();
    console.log("saveduser", savedUser);
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ error: "Error registering user", message });
  }
};
export const login = async (req, res) => {
  console.log("user is ", req.user);
  if (req.user) {
    res.status(201).json({
      message: "User logged in successfully",
      user: req.user.username,
      isMfaActive: req.user.isMfaActive,
    });
  } else {
    res.status(401).json({
      message: "Invalid username or password",
    });
  }
};
export const logout = async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "You are not logged in" });
  }
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ message: "Error logging out" });
    }
    res.status(200).json({ message: "Logged out successfully" });
  });
};
export const authStatus = async (req, res) => {};
export const setupMfa = async (req, res) => {};
export const verfiyMfa = async (req, res) => {};
export const resetMfa = async (req, res) => {};
