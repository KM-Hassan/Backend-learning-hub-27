import { Request, Response, NextFunction } from "express";


export const validateTreasure = (req: Request, res: Response, next: NextFunction): void => {
  let {name,category,value,description}=req.body;
  if (!name || typeof name != 'string'||
      !category || typeof category != 'string'
      || !value || typeof value != 'number'
      || typeof description != 'string'
  ) {
     res.status(400).json({
       success: false,
       message:'Invalid treasure data'
    })
    return;
  }

  next()
};
