import { errorHandler } from "./error.js";

export const isAuth = (req, res, next) =>
  req.user ? next() : next(errorHandler(401, "Unauthorized"));

export const isAdmin = (req, res, next) =>
  req.user?.role === "admin" ? next() : next(errorHandler(403, "Admins only"));

export const isContributor = (req, res, next) =>
  req.user?.role === "contributor" || req.user?.role === "admin"
    ? next()
    : next(errorHandler(403, "Contributors only"));
