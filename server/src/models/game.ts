import { DEFAULT_POSITION } from "chess.js";
import { Schema, model, Types } from "mongoose";
import { GameInterface, Result, Status } from "../interfaces/game";
import { UserModel } from "./user";

//TODO: Add middleware that player turn becomes player1 id 
const GameSchema = new Schema<GameInterface>(
  {
    player1: { type: Schema.Types.ObjectId, ref: UserModel, required: true },
    player2: { type: Schema.Types.ObjectId, ref: UserModel, default: null },
    playerTurn: { type: Schema.Types.ObjectId,default:null  },
    status: {
      type: String,
      enum: Object.values(Status),
      default: Status.Pending,
    },
    moves: { type: [String] },
    fen: { type: String, default: DEFAULT_POSITION },
    result: { type: String, enum: Object.values(Result), default: null },
    playerWhite: { type: Schema.Types.ObjectId, ref: UserModel, default: null },
    playerBlack: { type: Schema.Types.ObjectId, ref: UserModel, default: null },
  },
  { timestamps: true },
);

export const GameModel = model<GameInterface>("Game", GameSchema);
