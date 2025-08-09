import { TronWeb } from "tronweb";
import { URL } from "./config";
import { evaluate } from "mathjs";
import { TransferTRXDto } from "./types/dtos/transferTRX.dto";
import { TransferResponse } from "./types/responses/transfer.ro";

export async function transferTRX(dto: TransferTRXDto): Promise<TransferResponse> {
  try {
    const tronWeb = new TronWeb({
      fullHost: URL,
    });
    const privateKey = dto.fromPrivateKey;
    if (privateKey) {
      const amount = evaluate(`${dto.amount} * 1000000`);
      const tradeObj = await tronWeb.transactionBuilder.sendTrx(
        dto.toAddress,
        amount,
        dto.fromAddress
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
