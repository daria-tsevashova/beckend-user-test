const User = require("../models/User");
const Article = require("../models/Article");

// GET /api/users - публічний ендпоінт з пагінацією
exports.getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .select("-password")
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments();

    res.json({
      data: users,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Помилка при отриманні користувачів" });
  }
};

// GET /api/users/:id - публічний ендпоінт дані користувача + список статей
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ error: "Користувача не знайдено" });
    }

    const articles = await Article.find({
      authorId: user._id,
      published: true,
    }).select("title content createdAt");

    res.json({
      user,
      articles,
    });
  } catch (error) {
    res.status(500).json({ error: "Помилка при отриманні користувача" });
  }
};

// GET /api/users/me - приватний ендпоінт інформація про поточного користувача
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({ error: "Користувач не знайдено" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Помилка при отриманні інформації" });
  }
};

// PUT /api/users/avatar - приватний ендпоінт оновлення аватару
exports.updateAvatar = async (req, res) => {
  try {
    const { avatar } = req.body;

    if (!avatar) {
      return res.status(400).json({ error: "Аватар не вказано" });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { avatar },
      { new: true },
    ).select("-password");

    res.json({
      message: "Аватар оновлено",
      user,
    });
  } catch (error) {
    res.status(500).json({ error: "Помилка при оновленні аватару" });
  }
};

// PUT /api/users - приватний ендпоінт оновлення даних користувача
exports.updateUser = async (req, res) => {
  try {
    const { name, bio } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (bio !== undefined) updateData.bio = bio;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: "Жодних даних для оновлення" });
    }

    const user = await User.findByIdAndUpdate(req.userId, updateData, {
      new: true,
    }).select("-password");

    res.json({
      message: "Дані користувача оновлено",
      user,
    });
  } catch (error) {
    res.status(500).json({ error: "Помилка при оновленні даних" });
  }
};
