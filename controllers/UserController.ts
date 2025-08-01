import { Request, Response } from "express";
import AppDataSource from "../config/data-source";
import { User } from "../models/User";
import jwt from "jsonwebtoken"
import dotenv from "dotenv";

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY

export const getUsers = (req: Request, res: Response): Promise<Response> => {
    return new Promise(async (resolve, reject) => {
        try {
            const users = await AppDataSource.query("SELECT * FROM jadwal");
            resolve(res.json({
                data: users,
                message: "Users retrieved successfully"
            }));
        } catch (error) {
            reject(res.status(500).json({
                message: "Failed to retrieve users",
                error
            }));
        }
    });
}

export const getUserByEmailRaw = async (req: Request, res: Response) => {
    const email = req.params.email;
    const result = await AppDataSource.query(
        "SELECT * FROM users WHERE email = ? LIMIT 1", [email]
    );
    res.json(result.length > 0 ? result[0] : { message: "Not found" });
};

export const createUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;
    const userRepo = AppDataSource.getRepository(User);
    const user = userRepo.create({ name, email });
    await userRepo.save(user);
    res.status(201).json(user);
}

export const loginUser = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    try {
        const result = await AppDataSource.query("SELECT id, username, password FROM users WHERE username = ?", [username]);

        if (result.length === 0) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const user = result[0];

        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user.id, username: user.username }, `${SECRET_KEY}`, { expiresIn: "1h" });
        return res.json({ token: token, data: { id: user.id, username: user.username } });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const InsertUser = async (req: Request, res: Response) => {
    const { username, name, password, token } = req.body;
    try {
        const user = await AppDataSource.query("INSERT INTO users (username,name, password,token) VALUES (?, ?, ?, ?)", [username, name, password, token]);
        return res.status(201).json({ message: "User created successfully", user: user[0] });
    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({ message: "Internal server error" });
    }

}
