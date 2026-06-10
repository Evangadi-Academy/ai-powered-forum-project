import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import {
  validateQuestionHash,
  validateAnswerFitBody,
} from "../validations/question.validation.js";
import { assessAnswerAgainstQuestionController } from "../controller/question.controller.js";

const router = express.Router();

router.post(
  "/:questionHash/answer-fit",
  authenticateUser, // 1. verify bearer token
  validateQuestionHash, // 2. validate :questionHash param
  validateAnswerFitBody, // 3. validate request body
  assessAnswerAgainstQuestionController, // 4. handle request
);

export default router;
