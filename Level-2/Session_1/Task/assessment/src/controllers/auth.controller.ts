import { Request, Response } from "express";
import {IUser, User} from "../models/user.model";
import {hash,compare} from "bcrypt";
import {generateToken, TokenPayload} from "../utils/token";

export const register = async (req: Request, res: Response): Promise<Response> => {
  let {name, email, password} = req.body;
  if (!name || !email || !password || !name.length) {
    return res.status(400).json({
      success: false,
      message:'name, email and password are required'
    })
  }
  let foundUser:IUser|null = await User.findOne({ email });
  if (foundUser) {
   return res.status(400).json({
      success: false,
      message:'user already exists'
    })
  }


  password = await hash(password,10)
  let user:IUser =await User.create({name,email,password,role:'user'})
  return res.status(201).json({
    success: true,
    message:'user created successfully',
    data:user
  })

};

export const login = async (req: Request, res: Response): Promise<Response> => {
  let {email,password}=req.body;
  let foundUser:IUser|null = await User.findOne({email})
  if (!foundUser) {
    return res.status(401).json({
      success: false,
      message:'invalid credentials'
    })
  }
  const correctPassword = await compare(password,foundUser.password);
  if(!correctPassword){
    return res.status(401).json({
      success: false,
      message:'invalid credentials'
    })
  }
  let payload:TokenPayload={
    id:foundUser.id,
    email:foundUser.email,
    role:foundUser.role
  }
  let token = generateToken(payload)
  return res.status(200).json({
    success: true,
    message:'token created successfully',
    data:token
  })
  // TODO: wrap in try/catch -> 500

};
