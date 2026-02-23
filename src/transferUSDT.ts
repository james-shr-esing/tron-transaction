import { sendTransaction } from "./sendTransaction";
import { signTransaction } from "./signTransaction";
import { TransferUSDTDto } from "./types/dtos/transferUSDT.dto";
import { TransferResponse } from "./types/responses/transfer.ro";

export async function transferUSDT(
  dto: TransferUSDTDto,
): Promise<TransferResponse> {
  // console.log(dto);
  const transaction = await sendTransaction(dto);

  try {
    const result = await signTransaction(transaction, dto.myWallet);
    if (result.send.code) {
      throw new Error(result.send.message);
    }
    return {
      cryptoTransactionId: transaction.transaction.txID,
      timestamp: transaction.transaction.raw_data.timestamp,
    };
  } catch (error) {
    console.error(error);
    return {
      cryptoTransactionId: null,
      timestamp: null,
    };
  }
}
