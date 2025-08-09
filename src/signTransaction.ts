import { TronWeb } from "tronweb";
import { URL } from "./config";

export async function signTransaction(
  data: any,
  myWallet: { address: string; privateKey: string },
) {
  try {
    const tronWeb = new TronWeb({
      fullHost: URL,
      privateKey: myWallet.privateKey,
    });
    const signedTx = await tronWeb.trx.sign(data.transaction); // 签名交易
    const send = await tronWeb.trx.sendRawTransaction(signedTx); // 广播交易
    return { send, signedTx };
  } catch (error) {
    console.error(error);
    throw error;
  }
}