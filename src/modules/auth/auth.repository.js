import User from "./auth.model.js";

const createUser = (data) => User.create(data);

const findByEmail = (email) =>
  User.findOne({ email }).select("+password");

const findById = (id) => User.findById(id);

export default {
  createUser,
  findByEmail,
  findById,
};