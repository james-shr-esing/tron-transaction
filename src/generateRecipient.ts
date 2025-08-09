import Web3 from "web3";
import { TronWeb } from "tronweb";
import { URL } from "./config";
import { evaluate } from "mathjs";
import { GenerateRecipientDto } from "./types/dtos/generateRecipient.dto";

export async function generateRecipient(dto: GenerateRecipientDto) {
  const web3 = new Web3();
  const tronWeb = new TronWeb({
    fullHost: URL,
  });
  const recipient = tronWeb.address.toHex(dto.address).replace(/^41/, "0x");

  const amount = web3.utils.toHex(evaluate(`${dto.amount} * 1000000`)); // USDT 的單位是 6 位小數
  // console.log({recipient,amount})
  const encoded = web3.eth.abi.encodeParameters(
    ["address", "uint256"],
    [recipient, amount]
  );
  return encoded.replace("0x", "");
}
