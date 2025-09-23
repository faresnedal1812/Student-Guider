import User from "../models/user.model.js";
import { errorHandler } from "../utils/error.js";

export const listUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, "username email role");
    res.json(users);
  } catch (error) {
    next(error);
  }
};

export const setRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    const allowed = ["student", "contributor", "admin"];
    if (!allowed.includes(role)) return next(errorHandler(400, "Invalid role"));
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { $set: { role } },
      { new: true, projection: "username email role" }
    );
    if (!user) return next(errorHandler(404, "User not found"));
    res.json(user);
  } catch (error) {
    next(error);
  }
};
