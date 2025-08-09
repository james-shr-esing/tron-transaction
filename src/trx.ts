import { checkResultIsSuccess } from "./checkResultIsSuccess";
import {
  YOUR_ADDRESS,
  YOUR_PRIVATE_KEY,
  TARGET_ADDRESS,
  AMOUNT,
} from "./config";
import { transferTRX } from "./transferTrx";

async function main() {
  console.log(
    `start transfer TRX from ${YOUR_ADDRESS} to ${TARGET_ADDRESS} amount ${AMOUNT}`
  );
  try {
    const result = await transferTRX({
      fromAddress: YOUR_ADDRESS,
      fromPrivateKey: YOUR_PRIVATE_KEY,
      toAddress: TARGET_ADDRESS,
      amount: AMOUNT,
    });
    if (result.cryptoTransactionId) {
      console.log({
        id: result.cryptoTransactionId,
        successful: await checkResultIsSuccess(result.cryptoTransactionId),
      });
    } else {
      console.log(`TRX transfer failed`);
    }
  } catch (error) {
    console.error(error);
  }
}

main();
