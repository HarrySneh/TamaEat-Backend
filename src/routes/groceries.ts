import { Router } from "express";
import {
  getStores,
  getStoreById,
  getStoreProducts,
  approveStore,
  adminCreateGroceryStore,
  getOwnerGroceryStore,
  addProduct,
  deleteProduct,
  uploadProductImage,
  getGroceryOrders,
} from "../controllers/groceryController";
import { protect, authorize } from "../middleware/auth";
import { upload } from "../config/multer";

const router = Router();

router.get("/", getStores);
router.get("/:id", getStoreById);
router.get("/:id/products", getStoreProducts);

router.put("/:id/approve", protect, authorize("admin"), approveStore);
router.post(
  "/admin/create",
  protect,
  authorize("admin"),
  adminCreateGroceryStore,
);

router.get("/owner/store", protect, authorize("owner"), getOwnerGroceryStore);
router.post("/:id/products", protect, authorize("owner"), addProduct);
router.delete(
  "/:id/products/:productId",
  protect,
  authorize("owner"),
  deleteProduct,
);
router.post(
  "/:id/products/:productId/upload-image",
  protect,
  authorize("owner"),
  upload.single("image"),
  uploadProductImage,
);
router.get("/orders", protect, authorize("owner"), getGroceryOrders);

export default router;
