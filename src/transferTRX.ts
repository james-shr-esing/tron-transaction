import { TronWeb } from "tronweb";
import { URL } from "./config";
import { evaluate } from "mathjs";
import { TransferTRXDto } from "./types/dtos/transferTRX.dto";
import { TransferResponse } from "./types/responses/transfer.ro";
import BigNumber from "bignumber.js";

const TRX_DECIMALS = 6;

/** "1.234567" TRX -> "1234567" (sun) string */
export function toBaseUnitString(
  amount: string,
  decimals = TRX_DECIMALS,
): string {
  const bn = new BigNumber(amount);

  if (!bn.isFinite() || bn.isNaN())
    throw new Error(`Invalid amount: ${amount}`);
  if (bn.isNegative())
    throw new Error(`Amount must be non-negative: ${amount}`);

  // truncate extra decimals, avoid rounding up
  const fixed = bn.decimalPlaces(decimals, BigNumber.ROUND_DOWN);
  const base = fixed.times(new BigNumber(10).pow(decimals));

  return base.toFixed(0); // integer string
}

/** TRX string -> sun as safe integer number (throws if overflow) */
export function toSunNumber(amount: string): number {
  const sunStr = toBaseUnitString(amount, TRX_DECIMALS);

  // TronWeb sendTrx amount historically expects number; ensure it's safe
  const sunBn = new BigNumber(sunStr);
  if (!sunBn.isInteger()) throw new Error("Sun must be integer");
  if (sunBn.gt(Number.MAX_SAFE_INTEGER)) {
    throw new Error(
      `Amount too large for JS number: sun=${sunStr}. Use bigint-compatible API or chunk transfers.`,
    );
  }
  return sunBn.toNumber();
}

export async function transferTRX(
  dto: TransferTRXDto,
): Promise<TransferResponse> {
  try {
    const tronWeb = new TronWeb({
      fullHost: URL,
    });
    const privateKey = dto.fromPrivateKey;
    if (privateKey) {
      const amountSun = toSunNumber(dto.amount); // ✅ BigNumber 轉換
      const tradeObj = await tronWeb.transactionBuilder.sendTrx(
        dto.toAddress,
        amountSun,
        dto.fromAddress,
      );
      const signedTxn = await tronWeb.trx.sign(tradeObj, privateKey);
      const receipt = await tronWeb.trx.sendRawTransaction(signedTxn);
      if (receipt.code) {
        throw new Error(receipt.message);
      }
      return {
        cryptoTransactionId: receipt.transaction.txID,
        timestamp: receipt.transaction.raw_data.timestamp,
      };
    } else {
      throw new Error("invalid private key");
    }
  } catch (error) {
    console.error(error);
    return {
      cryptoTransactionId: null,
      timestamp: null,
    };
  }
}
