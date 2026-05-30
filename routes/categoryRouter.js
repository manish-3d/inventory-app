const { Router } = require("express");

const router = Router();

const categoryController =
  require("../controllers/categoryController");

router.get(
  "/",
  categoryController.categoryListGet
);

router.get(
  "/categories/create",
  categoryController.categoryCreateGet
);

router.post(
  "/categories/create",
  categoryController.categoryCreatePost
);

router.get(
  "/categories/:id",
  categoryController.categoryDetailGet
);

module.exports = router;