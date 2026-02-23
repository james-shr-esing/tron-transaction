import { gettransactioninfobyid } from "./gettransactioninfobyid";
import { getTrxEvent } from "./getTrxEvent";
import { getUSDTEvent } from "./getUSDTEvent";
import { whiteList } from "./config";
import { hexToTronAddress } from "./hexToTronAddress";

export async function packageTransactionDetail(txId: string) {
  console.log(`start package ${txId} wait 3 second`);
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const payload: {
    currency: string;
    txId: string;
    amount: string;
    fee: string;
    energy: string;
    delegate: boolean;
    delegator: string;
    from: string;
    to: string;
  } = {
    currency: null,
    txId: null,
    amount: null,
    fee: null,
    energy: null,
    delegate: false,
    delegator: null,
    from: null,
    to: null,
  };
  payload.txId = txId;
  const transactionInfo = await gettransactioninfobyid(txId);
  payload.fee = transactionInfo.data.fee.toString();
  payload.energy = transactionInfo.data.receipt.origin_energy_usage?.toString();
  const [trxEvents, usdtEvents] = await Promise.all([
    getTrxEvent(transactionInfo.data.blockNumber),
    getUSDTEvent(transactionInfo.data.blockTimeStamp),
  ]);
  // console.log(" usdtEvents : " + JSON.stringify(usdtEvents));
  for (const usdtEvent of usdtEvents.data.data) {
    if (txId === usdtEvent.transaction_id) {
      payload.currency = "USDT";
      payload.amount = usdtEvent.result.value;
      payload.from = hexToTronAddress(usdtEvent.result.from.replace("0x", ""));
      payload.to = hexToTronAddress(usdtEvent.result.to.replace("0x", ""));
    }
  }

  for (const trxEvent of trxEvents.data.transactions) {
    if (
      ["TransferContract", "TriggerSmartContract"].includes(
        trxEvent.raw_data.contract[0].type,
      )
    ) {
      if (txId === trxEvent.txID) {
        if (trxEvent.raw_data.contract[0].type === "TransferContract") {
          payload.currency = "TRX";
          payload.amount =
            trxEvent.raw_data.contract[0].parameter.value.amount.toString();
          payload.to = trxEvent.raw_data.contract[0].parameter.value.to_address;
          payload.from =
            trxEvent.raw_data.contract[0].parameter.value.owner_address;
        }
        if (trxEvent.raw_data.contract[0].type === "TriggerSmartContract") {
          if (
            trxEvent.raw_data.contract[0].parameter.value.owner_address !==
            payload.from
          ) {
            payload.delegate = true;
            payload.delegator =
              trxEvent.raw_data.contract[0].parameter.value.owner_address;
          }
        }
      }
    }
  }
  // console.log(" payload : " + JSON.stringify(payload));
  return payload;
}

packageTransactionDetail(
  "06005b23b6cfa9abb842991b08e4e46227ec7a7a0efd660f9f2e0efec3d1f15e",
);
