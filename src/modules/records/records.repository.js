import Record from "./records.model.js";

const create = (data) => Record.create(data);

const findAll = async ({ page, limit, search, sortBy, order }) => {
  const filter = search
    ? {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  const skip = (page - 1) * limit;

  const [records, total] = await Promise.all([
    Record.find(filter)
      .sort({ [sortBy]: order === "asc" ? 1 : -1 })
      .skip(skip)
      .limit(limit),
    Record.countDocuments(filter),
  ]);

  return { records, total };
};

const findById = (id) => Record.findById(id);

const updateById = (id, data) =>
  Record.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

const deleteById = (id) => Record.findByIdAndDelete(id);

export default {
  create,
  findAll,
  findById,
  updateById,
  deleteById,
};