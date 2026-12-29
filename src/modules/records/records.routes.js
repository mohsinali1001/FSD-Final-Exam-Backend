import { Router } from "express";
import controller from "./records.controller.js";
import validate from "../../middlewares/validate.middleware.js";
import {
  createRecordSchema,
  updateRecordSchema,
} from "./records.validator.js";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/", authenticate, authorize("admin"), validate(createRecordSchema), controller.createRecord);

router.get("/", authenticate, controller.getAllRecords);

router.get("/:id", authenticate, controller.getRecordById);

router.put("/:id", authenticate, authorize("admin"), validate(updateRecordSchema), controller.updateRecord);

router.delete("/:id", authenticate, authorize("admin"), controller.deleteRecord);
export default router;