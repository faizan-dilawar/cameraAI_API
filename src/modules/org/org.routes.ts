import { Router } from "express";
import { authGuard } from "../../common/guards/auth.guard";

const router = Router();

router.get("/", authGuard, (req, res) => {
  res.json({
    message: "Org data accessed",
  });
});

export default router;
