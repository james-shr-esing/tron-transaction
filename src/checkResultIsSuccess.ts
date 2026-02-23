import { gettransactioninfobyid } from "./gettransactioninfobyid";

export async function checkResultIsSuccess(txId: string): Promise<boolean> {
  try {
    let count = 0;
    let apiResult = await gettransactioninfobyid(txId);
    while (Object.keys(apiResult.data).length === 0 && count < 10) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      count++;
      apiResult = await gettransactioninfobyid(txId);
    }
    // if result.data is a empty object {} retry until result.data is not a empty object
    console.log(
      `${txId} success : ${apiResult.data.result === undefined && count < 10}`,
    );
    return apiResult.data.result === undefined && count < 10;
  } catch (error) {
    console.error(error);
    return false;
  }
}
