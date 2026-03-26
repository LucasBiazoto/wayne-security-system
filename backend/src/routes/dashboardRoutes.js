import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    totalUsers: 1,
    totalResources: 1
  });
});

export default router;