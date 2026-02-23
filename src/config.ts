import "dotenv/config";

export const URL = process.env.URL as string;
export const USDT_CONTRACT_ADDRESS = process.env
  .USDT_CONTRACT_ADDRESS as string;
export const TREASURY_ADDRESS = process.env.TREASURY_ADDRESS as string;
export const TREASURY_PRIVATE_KEY = process.env.TREASURY_PRIVATE_KEY as string;
export const SOURCE_ADDRESS = process.env.SOURCE_ADDRESS as string;
export const SOURCE_PRIVATE_KEY = process.env.SOURCE_PRIVATE_KEY as string;
export const TARGET_ADDRESS = process.env.TARGET_ADDRESS as string;
export const AMOUNT = process.env.AMOUNT as string;
export const DELEGATE: boolean = process.env.DELEGATE === "true";
export const DEPOSIT: boolean = process.env.DEPOSIT === "true";
export const whiteList: string[] = [TREASURY_ADDRESS, SOURCE_ADDRESS];
