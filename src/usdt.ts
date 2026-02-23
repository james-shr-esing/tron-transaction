import { checkResultIsSuccess } from "./checkResultIsSuccess";
import {
  TREASURY_ADDRESS,
  TREASURY_PRIVATE_KEY,
  SOURCE_ADDRESS,
  SOURCE_PRIVATE_KEY,
  TARGET_ADDRESS,
  AMOUNT,
  DELEGATE,
  DEPOSIT,
} from "./config";
import { packageTransactionDetail } from "./packageTransactionDetail";
import { transferUSDT } from "./transferUSDT";

async function main() {
  console.log(
    `start transfer USDT from ${DEPOSIT ? TREASURY_ADDRESS : SOURCE_ADDRESS} to ${DEPOSIT ? SOURCE_ADDRESS : TARGET_ADDRESS} amount ${AMOUNT} ${DELEGATE ? `delegate` : `not delegate`}`,
  );
  try {
    const result = await transferUSDT({
      address: DEPOSIT ? SOURCE_ADDRESS : TARGET_ADDRESS,
      amount: AMOUNT,
      myWallet: {
        ownerAddress: DEPOSIT
          ? TREASURY_ADDRESS
          : DELEGATE
            ? TREASURY_ADDRESS
            : SOURCE_ADDRESS,
        address: DEPOSIT ? TREASURY_ADDRESS : SOURCE_ADDRESS,
        privateKey: DEPOSIT
          ? TREASURY_PRIVATE_KEY
          : DELEGATE
            ? TREASURY_PRIVATE_KEY
            : SOURCE_PRIVATE_KEY,
      },
    });
    if (result.cryptoTransactionId) {
      console.log({
        id: result.cryptoTransactionId,
        successful: await checkResultIsSuccess(result.cryptoTransactionId),
        payload: await packageTransactionDetail(result.cryptoTransactionId),
      });
    } else {
      console.log(`USDT transfer failed`);
    }
  } catch (error) {
    console.error(error);
  }
}

main();
