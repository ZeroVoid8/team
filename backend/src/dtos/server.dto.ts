import { Request } from "express";

// SERVICE
export interface CreateDto {
  name: string;
}
export interface RemoveDto {
  name: string;
}

// CONTROLLER
export interface CreateReqDto extends Request {
  body: CreateDto;
}
export interface RemoveReqDto extends Request {
  body: RemoveDto;
}
