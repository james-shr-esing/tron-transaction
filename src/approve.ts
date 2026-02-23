import { executeApprove } from "./executeApprove";
import {
  URL,
  TREASURY_ADDRESS,
  SOURCE_ADDRESS,
  SOURCE_PRIVATE_KEY,
} from "./config";
import { TronWeb } from "tronweb";

async function main() {
  console.log(
    `address ${SOURCE_ADDRESS} approve delegate transfer USDT by ${TREASURY_ADDRESS} amount UNLIMITED`,
  );
  try {
    const result = await executeApprove({
      tronweb: new TronWeb({
        fullHost: URL,
      }),
      privateKey: SOURCE_PRIVATE_KEY,
      spenderAddress: TREASURY_ADDRESS,
      amount: "UNLIMITED",
    });
    if (result) {
      console.log("Approve successful! Transaction Hash:", result);
    } else {
      console.log("Approve failed");
    }
  } catch (error) {
    console.error(error);
  }
}

main();
