const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email allaqachon ro\'yxatdan o\'tgan' });

    const user = new User({ name, email, password, role }); // In production use bcrypt
    await user.save();
    res.status(201).json({ message: 'Ro\'yxatdan o\'tdingiz', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password }); // In production use bcrypt
    if (!user) return res.status(400).json({ message: 'Email yoki parol noto\'g\'ri' });

    res.json({ message: 'Xush kelibsiz', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
