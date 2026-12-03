import jwt from "jsonwebtoken";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not set.");
  }
  return jwt.sign(payload, process.env.JWT_SECRET,{expiresIn: "1h"});


};

export const verifyToken = (token: string): TokenPayload => {
  if(!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not set.");
  }
  let decoded= jwt.verify(token, process.env.JWT_SECRET)
  if (typeof decoded === "string") {
    throw new Error("Invalid token payload");
  }

  return decoded as TokenPayload;
};
