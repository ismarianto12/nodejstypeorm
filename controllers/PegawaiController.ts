import { Request, Response } from "express";
import AppDataSource from "../config/data-source";
export default class PegawaiController {

   static async GetALldata(req: Request, res: Response): Promise<Response> {
        try {
            const data = await AppDataSource.query("SELECT * FROM mapel");
            return res.json({
                data: data,
                message: "Data retrieved successfully"
            })
        } catch (error) {
            console.error("Error retrieving data:", error);
            return res.status(500).json({ message: "Internal server error" });
        }   
    }

    static async GetDataById(req: Request, res: Response): Promise<Response> {
        const id = req.params.id;
        try {
            const data = await AppDataSource.query("SELECT * FROM mapel WHERE id = ?", [id]);
            if (data.length > 0) {
                return res.json({
                    data: data[0],
                    message: "Data retrieved successfully"
                });
            } else {
                return res.status(404).json({ message: "Data not found" });
            }
        } catch (error) {
            console.error("Error retrieving data:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}