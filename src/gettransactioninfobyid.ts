import axios, { AxiosResponse } from "axios";
import https from "https";
import { URL } from "./config";
import { TronTransactionInfoResponse } from "./types/responses/transactionInfo.ro";

export async function gettransactioninfobyid(txId: string) {
  try {
    const url = `${URL}/wallet/gettransactioninfobyid`;
    const result: AxiosResponse<
      TronTransactionInfoResponse,
      TronTransactionInfoResponse
    > = await axios({
      url,
      method: "POST",
      httpsAgent: new https.Agent({
        rejectUnauthorized: false,
      }),
      data: {
        value: txId,
      },
      timeout: 1000 * 30,
      timeoutErrorMessage: "request timeout",
    });
    // console.log(txId + " result : " + JSON.stringify(result.data));
    return result;
  } catch (error) {
    console.error(error);
    return {
      data: {} as TronTransactionInfoResponse,
    } as AxiosResponse<
      TronTransactionInfoResponse,
      TronTransactionInfoResponse
    >;
  }
}
