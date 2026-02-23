import axios, { AxiosResponse } from "axios";
import https from "https";
import { URL } from "./config";
import { trxEventResponse } from "./types/responses/trxEvent.ro";

export async function getTrxEvent(blockNum: number) {
  try {
    const url = `${URL}/wallet/getblockbynum`;
    const result: AxiosResponse<trxEventResponse, trxEventResponse> =
      await axios({
        url,
        method: "POST",
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        data: {
          num: blockNum,
          detail: true,
          visible: true,
        },
        timeout: 1000 * 30,
        timeoutErrorMessage: "request timeout",
      });
    // console.log(blockNum + " result : " + JSON.stringify(result.data));
    return result;
  } catch (error) {
    console.error(error);
    return {
      data: {} as trxEventResponse,
    } as AxiosResponse<trxEventResponse, trxEventResponse>;
  }
}
