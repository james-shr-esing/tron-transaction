import { DELEGATE, URL, USDT_CONTRACT_ADDRESS } from "./config";
import axios, { AxiosResponse } from "axios";
import https from "https";
import { TronGridTransactionResponse } from "./types/responses/tronGridTransaction.ro";
import { generateRecipient } from "./generateRecipient";
import { SendTransactionDto } from "./types/dtos/sendTransaction.dto";

export async function sendTransaction(dto: SendTransactionDto) {
  try {
    const url = `${URL}/wallet/triggersmartcontract`;
    const parameter = await generateRecipient({
      sourceAddress: dto.myWallet.address,
      recipientAddress: dto.address,
      amount: dto.amount,
    });
    console.log(`start request ${url}`);
    const result: AxiosResponse<
      TronGridTransactionResponse,
      TronGridTransactionResponse
    > = await axios({
      url,
      method: "POST",
      httpsAgent: new https.Agent({
        rejectUnauthorized: false,
      }),
      timeout: 1000 * 30,
      timeoutErrorMessage: "request timeout",
      headers: {},
      data: {
        owner_address: dto.myWallet.ownerAddress,
        contract_address: USDT_CONTRACT_ADDRESS,
        function_selector: DELEGATE
          ? "transferFrom(address,address,uint256)"
          : "transfer(address,uint256)",
        parameter,
        fee_limit: 1000000000,
        call_value: 0,
        visible: true,
      },
    });

    return result.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}
