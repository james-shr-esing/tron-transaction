import Web3 from "web3";
import { TronWeb } from "tronweb";
import { DELEGATE, URL } from "./config";
import { GenerateRecipientDto } from "./types/dtos/generateRecipient.dto";
import BigNumber from "bignumber.js";

const USDT_DECIMALS = 6;

/**
 * Convert decimal string amount (e.g. "12.345678") into base-units hex (uint256)
 * - Truncates beyond `decimals` (ROUND_DOWN)
 * - Rejects negative / non-numeric
 */
export function toBaseUnitHex(
  amount: string,
  decimals = USDT_DECIMALS,
): string {
  const bn = new BigNumber(amount);

  if (!bn.isFinite() || bn.isNaN()) {
    throw new Error(`Invalid amount: ${amount}`);
  }
  if (bn.isNegative()) {
    throw new Error(`Amount must be non-negative: ${amount}`);
  }

  // truncate to allowed decimals (avoid rounding up)
  const fixed = bn.decimalPlaces(decimals, BigNumber.ROUND_DOWN);

  // base units integer
  const base = fixed.times(new BigNumber(10).pow(decimals));

  // Ensure integer (string) then to hex
  const intStr = base.toFixed(0); // no decimals
  // If you want to disallow 0 amount, uncomment:
  // if (intStr === "0") throw new Error("Amount must be greater than 0");

  const hex = new BigNumber(intStr).toString(16);
  return "0x" + hex;
}

export async function generateRecipient(dto: GenerateRecipientDto) {
  const web3 = new Web3();
  const tronWeb = new TronWeb({
    fullHost: URL,
  });
  const sourceAddress = tronWeb.address
    .toHex(dto.sourceAddress)
    .replace(/^41/, "0x");
  const recipient = tronWeb.address
    .toHex(dto.recipientAddress)
    .replace(/^41/, "0x");

  // const amount = web3.utils.toHex(evaluate(`${dto.amount} * 1000000`)); // USDT 的單位是 6 位小數
  const amountHex = toBaseUnitHex(dto.amount, USDT_DECIMALS);
  const encoded = DELEGATE
    ? web3.eth.abi.encodeParameters(
        ["address", "address", "uint256"],
        [sourceAddress, recipient, amountHex],
      )
    : web3.eth.abi.encodeParameters(
        ["address", "uint256"],
        [recipient, amountHex],
      );
  return encoded.replace("0x", "");
}
