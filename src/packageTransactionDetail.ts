import { gettransactioninfobyid } from "./gettransactioninfobyid";
import { getTrxEvent } from "./getTrxEvent";
import { getUSDTEvent } from "./getUSDTEvent";
import { hexToTronAddress } from "./hexToTronAddress";

interface TransactionDetail {
  currency: string | null;
  txId: string;
  amount: string | null;
  fee: string;
  energy: string | null;
  delegate: boolean;
  delegator: string | null;
  from: string | null;
  to: string | null;
}

const DELAY_MS = 3000;

export async function packageTransactionDetail(
  txId: string,
): Promise<TransactionDetail> {
  console.log(`start package ${txId} wait ${DELAY_MS / 1000} second`);
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));

  // 1. 取得交易資訊（手續費 & 能量消耗）
  const transactionInfo = await gettransactioninfobyid(txId);
  const { fee, receipt, blockNumber, blockTimeStamp } = transactionInfo.data;

  const detail: TransactionDetail = {
    currency: null,
    txId,
    amount: null,
    fee: fee.toString(),
    energy: receipt.origin_energy_usage?.toString() ?? null,
    delegate: false,
    delegator: null,
    from: null,
    to: null,
  };

  // 2. 同時查詢 TRX & USDT events
  const [trxEvents, usdtEvents] = await Promise.all([
    getTrxEvent(blockNumber),
    getUSDTEvent(blockTimeStamp),
  ]);

  // 3. 判斷幣別與轉帳明細
  const matchedUsdtEvent = usdtEvents.data.data.find(
    (e) => e.transaction_id === txId,
  );

  if (matchedUsdtEvent) {
    detail.currency = "USDT";
    detail.amount = matchedUsdtEvent.result.value;
    detail.from = hexToTronAddress(
      matchedUsdtEvent.result.from.replace("0x", ""),
    );
    detail.to = hexToTronAddress(matchedUsdtEvent.result.to.replace("0x", ""));
  }

  // 4. 從同區塊的 TRX 交易中，找出 TRX 轉帳或 delegate 代付
  const matchedTrxEvents = trxEvents.data.transactions.filter(
    (tx) => tx.txID === txId,
  );

  for (const trxEvent of matchedTrxEvents) {
    const contract = trxEvent.raw_data.contract[0];
    const { type, parameter } = contract;

    if (type === "TransferContract") {
      detail.currency = "TRX";
      detail.amount = parameter.value.amount.toString();
      detail.to = parameter.value.to_address;
      detail.from = parameter.value.owner_address;
    }

    if (type === "TriggerSmartContract") {
      const callerAddress = parameter.value.owner_address;
      if (callerAddress !== detail.from) {
        detail.delegate = true;
        detail.delegator = callerAddress;
      }
    }
  }

  return detail;
}
