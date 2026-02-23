import { TronWeb } from "tronweb";
import { URL } from "./config";

const tronWeb = new TronWeb({ fullHost: URL });

export function hexToTronAddress(hex: string) {
  return tronWeb.address.fromHex("41" + hex);
}

console.log(hexToTronAddress("14d5848d44161b87751410bda070f0458e7d8682"));
