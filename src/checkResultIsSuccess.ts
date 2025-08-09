import axios, { AxiosResponse } from "axios";
import https from "https";
import { URL } from "./config";
import { TronTransactionInfoResponse } from "./types/responses/transactionInfo.ro";

export async function checkResultIsSuccess(txId: string): Promise<boolean> {
  try {
    let count = 0;
    let apiResult = await requestApi(txId);
    while (Object.keys(apiResult.data).length === 0 && count < 10) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      count++;
      apiResult = await requestApi(txId);
    }
    // if result.data is a empty object {} retry until result.data is not a empty object
    console.log(
      `${txId} success : ${apiResult.data.result === undefined && count < 10}`
    );
    return apiResult.data.result === undefined && count < 10;
  } catch (error) {
    console.error(error);
    return false;
  }
}

async function requestApi(txId: string) {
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
    console.log(txId + " result : " + JSON.stringify(result.data));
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
