import { IPlayer, IPlayerSignup } from "@/interfaces/IPlayers";
import { Signin } from "@/interfaces/ISignIn";
import { Request } from "express";

// Service ------------------------------

export interface allPlayersDto {
  page: string;
  server: string;
}
export interface allAttendanceDto {
  server: string;
}

export interface createDto {
  user: Signin;
  player: IPlayerSignup;
}
export interface removeDto {
  id: string;
}

export interface createCharacterDto {
  id: string;
  character: IPlayer;
}
export interface removeCharacterDto {
  id: string;
}
export interface CreateAttendanceDto {
  id: string;
}

export interface CancelAttendanceDto {
  id: string;
}
// Controller ---------------------------------

export interface allPlayersReqDto extends Request {
  query: {
    page: string;
  };
  body: {
    server: string;
  };
}
export interface allAttendanceReqDto extends Request {
  body: allAttendanceDto;
}

export interface createReqDto extends Request {
  body: createDto;
}

export interface removeReqDto extends Request {
  body: removeDto;
}
export interface createCharacterReqDto extends Request {
  body: createCharacterDto;
}

export interface removeCharacterReqDto {
  body: removeCharacterDto;
}

export interface CreateAttendanceReqDto {
  body: CreateAttendanceDto;
}

export interface CancelAttendanceReqDto {
  body: CancelAttendanceDto;
}
