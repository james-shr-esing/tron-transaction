import axios, { AxiosResponse } from "axios";
import https from "https";
import { URL, USDT_CONTRACT_ADDRESS } from "./config";
import { usdtEventResponse } from "./types/responses/usdtEvent.ro";

export async function getUSDTEvent(blockTimestamp: number) {
  try {
    const url = `${URL}/v1/contracts/${USDT_CONTRACT_ADDRESS}/events?event_name=Transfer&only_confirmed=false&order_by=block_timestamp%2Cdesc&limit=10&min_block_timestamp=${blockTimestamp}&max_block_timestamp=${blockTimestamp}`;
    // console.log(" url : " + url);
    const result: AxiosResponse<usdtEventResponse, usdtEventResponse> =
      await axios({
        url,
        method: "GET",
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        timeout: 1000 * 30,
        timeoutErrorMessage: "request timeout",
      });
    // console.log(" result : " + JSON.stringify(result.data));
    return result;
  } catch (error) {
    console.error(error);
    return {
      data: {} as usdtEventResponse,
    } as AxiosResponse<usdtEventResponse, usdtEventResponse>;
  }
}
