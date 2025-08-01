import { Router } from "express";
import { getUsers, getUserByEmailRaw, createUser, loginUser, InsertUser } from "../controllers/UserController";
import PegawaiController from "../controllers/PegawaiController";

const router = Router();

router.get("/users", getUsers);
router.get("/users/email/:email", getUserByEmailRaw);
//router pegawai 
router.get("/pegawai", PegawaiController.GetALldata);
router.get("/pegawai/:id", PegawaiController.GetDataById);

router.post("/users/login", loginUser);
router.post("/users/create", InsertUser); 
router.post("/users", createUser);

export default router;