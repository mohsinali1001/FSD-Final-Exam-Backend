import service from "./records.service.js";

const createRecord = async (req, res, next) => {
  try {
    const record = await service.createRecord(req.body);

    res.status(201).json({
      success: true,
      message: "Record created successfully",
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

const getAllRecords = async (req, res, next) => {
  try {
    const result = await service.getAllRecords(req.query);

    res.status(200).json({
      success: true,
      data: result.records,
      meta: result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

const getRecordById = async (req, res, next) => {
  try {
    const record = await service.getRecordById(req.params.id);

    res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const record = await service.updateRecord(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Record updated successfully",
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    await service.deleteRecord(req.params.id);

    res.status(200).json({
      success: true,
      message: "Record deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};