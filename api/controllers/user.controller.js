import { errorHandler } from "../utils/error.js";
import validator from "validator";
import bcryptjs from "bcryptjs";
import User from "../models/user.model.js";

export const deleteUser = async (req, res, next) => {
  if (req.user.role !== "admin" && req.user.id !== req.params.userId) {
    return next(errorHandler(401, "You are not allowed to delete this user!"));
  }
  try {
    await User.findByIdAndDelete(req.params.userId);
    if (req.user.id === req.params.userId) {
      res
        .status(200)
        .clearCookie("access_token")
        .json("User has been deleted!");
    } else {
      res.status(200).json("User has been deleted!");
    }
  } catch (error) {
    next(error);
  }
};

export const yassenTest = (req, res, next) => {
  res.status(200).json({ message: "Api is working successfully from yassen" });
};

export const updateUser = async (req, res, next) => {
  if (req.user.id !== req.params.userId) {
    return next(errorHandler(401, "You are not allowed to update this user!"));
  }
  if (
    (!req.body.username &&
      !req.body.email &&
      !req.body.password &&
      !req.body.profilePicture) ||
    req.body.username === "" ||
    req.body.email === "" ||
    req.body.password === ""
  ) {
    return next(errorHandler(400, "There is no field that updated!"));
  }
  if (req.body.username) {
    if (req.body.username.length < 8) {
      return next(errorHandler(400, "Username must be 8 characters at least!"));
    }
    if (req.body.username !== req.body.username.toLowerCase()) {
      return next(errorHandler(400, "Username must be lowecase!"));
    }
    if (!req.body.username.match(/^[a-zA-Z0-9]+$/)) {
      return next(
        errorHandler(
          400,
          "Username can only contain letters and numbers without spaces or any special characters!"
        )
      );
    }
    // if (req.body.username.includes(" ")) {
    //   return next(errorHandler(400, "Username should not contain spaces!"));
    // }
  }
  if (req.body.email) {
    if (!validator.isEmail(req.body.email)) {
      return next(errorHandler(400, "Invalid email format!"));
    }
  }
  if (req.body.password) {
    if (!validator.isStrongPassword(req.body.password, { minLength: 6 })) {
      return next(
        errorHandler(
          400,
          "Weak password (must contain lowercase, uppercase, numbers, symbols)!"
        )
      );
    }
    req.body.password = bcryptjs.hashSync(req.body.password, 10);
  }
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.userId,
      {
        $set: {
          username: req.body.username,
          email: req.body.email,
          password: req.body.password,
          profilePicture: req.body.profilePicture,
        },
      },
      { new: true }
    );
    const { password: pass, ...rest } = updatedUser._doc;
    res.status(200).json(rest);
  } catch (error) {
    next(error);
  }
};

