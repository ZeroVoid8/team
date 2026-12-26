import { Request } from "express";

// Service
export interface AllAdmsDto {
  server: string;
}

export interface RemoveAdmDto {
  id: string;
}

export interface BanAdmDto {
  id: string;
}

// Controller
export interface AllAdmsReqDto extends Request {
  body: AllAdmsDto;
}
export interface removeAdmReqDto extends Request {
  body: {
    id: string;
  };
}

export interface BanAdmReqDto extends Request {
  body: {
    id: string;
  };
}
