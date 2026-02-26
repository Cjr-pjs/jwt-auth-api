import users from "../models/users.js"
import generateToken from "../config/jwt.js";

const authController = {

  register(req, res) {
    const { username, password, email } = req.body;

    if (!username || !password || !email) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    const existingEmail = users.find(u => u.email === email);
    if (existingEmail) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const newUser = {
      username,
      password,
      email,
      role: 'standard'
    };

    users.push(newUser);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        username: newUser.username,
        email: newUser.email,
        role: newUser.role
      }
    });
  },

  login(req, res) {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const user = users.find(u => u.username === username);

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user);

    const { password: _, ...userSafeData } = user;

    res.json({
      message: "Login successful",
      token,
      user: userSafeData
    });
  },

  dashboard(req, res) {
    res.json({
      message: `Welcome ${req.user.username}!`,
      role: req.user.role
    });
  },

  adminRoute(req, res) {
    res.json({
      message: `Welcome Admin ${req.user.username}!`,
      role: req.user.role
    });
  }

};

export default authController;