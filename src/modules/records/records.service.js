import repository from "./records.repository.js";

const createRecord = async (data) => repository.create(data);

const getAllRecords = async (query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const search = String(query.search || "").trim();

  const allowedSortFields = ["title", "createdAt", "updatedAt", "status"];
  const sortBy = allowedSortFields.includes(query.sortBy)
    ? query.sortBy
    : "createdAt";

  const order = query.order === "asc" ? "asc" : "desc";

  const result = await repository.findAll({
    page,
    limit,
    search,
    sortBy,
    order,
  });

  return {
    records: result.records,
    pagination: {
      total: result.total,
      page,
      limit,
      totalPages: Math.ceil(result.total / limit),
    },
  };
};

const getRecordById = async (id) => {
  const record = await repository.findById(id);

  if (!record) {
    const error = new Error("Record not found");
    error.statusCode = 404;
    throw error;
  }

  return record;
};

const updateRecord = async (id, data) => {
  const record = await repository.updateById(id, data);

  if (!record) {
    const error = new Error("Record not found");
    error.statusCode = 404;
    throw error;
  }

  return record;
};

const deleteRecord = async (id) => {
  const record = await repository.deleteById(id);

  if (!record) {
    const error = new Error("Record not found");
    error.statusCode = 404;
    throw error;
  }

  return record;
};

export default {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};