import { checkResultIsSuccess } from "./checkResultIsSuccess";
import {
  TREASURY_ADDRESS,
  TREASURY_PRIVATE_KEY,
  TARGET_ADDRESS,
  AMOUNT,
  DEPOSIT,
  SOURCE_ADDRESS,
  SOURCE_PRIVATE_KEY,
} from "./config";
import { packageTransactionDetail } from "./packageTransactionDetail";
import { transferTRX } from "./transferTrx";

async function main() {
  console.log(
    `start transfer TRX from ${DEPOSIT ? TREASURY_ADDRESS : SOURCE_ADDRESS} to ${DEPOSIT ? SOURCE_ADDRESS : TARGET_ADDRESS} amount ${AMOUNT}`,
  );
  try {
    const result = await transferTRX({
      fromAddress: DEPOSIT ? TREASURY_ADDRESS : SOURCE_ADDRESS,
      fromPrivateKey: DEPOSIT ? TREASURY_PRIVATE_KEY : SOURCE_PRIVATE_KEY,
      toAddress: DEPOSIT ? SOURCE_ADDRESS : TARGET_ADDRESS,
      amount: AMOUNT,
    });
    if (result.cryptoTransactionId) {
      console.log({
        id: result.cryptoTransactionId,
        successful: await checkResultIsSuccess(result.cryptoTransactionId),
        payload: await packageTransactionDetail(result.cryptoTransactionId),
      });
    } else {
      console.log(`TRX transfer failed`);
    }
  } catch (error) {
    console.error(error);
  }
}

main();
