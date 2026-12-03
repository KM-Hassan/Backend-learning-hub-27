import { Request, Response } from "express";
import {ITreasure, Treasure} from "../models/treasure.model";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  let filter = req.query.category?{category:req.query.category}:{};

  let treasuries = await Treasure.find(filter )
  return  res.status(200).json({
    success: true,
    data: treasuries
  })
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  let result = await Treasure.create(req.body);
  return res.status(201).json({
    success: true,
    message: "Treasure created successfully",
    data: result
  })
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  // TODO: not found -> 404
  // TODO: 200 { treasure }
  throw new Error("Not implemented");
};
