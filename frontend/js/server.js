const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// USER SCHEMA & MODEL
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// Hash password before saving to database
userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

const User = mongoose.model("User", userSchema);

// Export for use in your API routes
module.exports = User;

// সাইনআপ রুট
app.post("/api/signup", async (req, res) => {
  try {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10); // পাসওয়ার্ড লক করা
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: "User registered!" });
  } catch (err) {
    res.status(500).json({ error: "Registration failed!" });
  }
});

// লগইন রুট
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    res.json({ message: "Login success!", userId: user._id });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});