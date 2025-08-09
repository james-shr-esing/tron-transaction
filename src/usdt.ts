import { checkResultIsSuccess } from "./checkResultIsSuccess";
import {
  YOUR_ADDRESS,
  YOUR_PRIVATE_KEY,
  TARGET_ADDRESS,
  AMOUNT,
} from "./config";
import { transferUSDT } from "./transferUSDT";

async function main() {
  console.log(
    `start transfer USDT from ${YOUR_ADDRESS} to ${TARGET_ADDRESS} amount ${AMOUNT}`
  );
  try {
    const result = await transferUSDT({
      address: TARGET_ADDRESS,
      amount: AMOUNT,
      myWallet: { address: YOUR_ADDRESS, privateKey: YOUR_PRIVATE_KEY },
    });
    if (result.cryptoTransactionId) {
      console.log({
        id: result.cryptoTransactionId,
        successful: await checkResultIsSuccess(result.cryptoTransactionId),
      });
    } else {
      console.log(`USDT transfer failed`);
    }
  } catch (error) {
    console.error(error);
  }
}

main();
