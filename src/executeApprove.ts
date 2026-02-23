import { TronWeb } from "tronweb";
import { USDT_CONTRACT_ADDRESS } from "./config";

export async function executeApprove(dto: {
  tronweb: TronWeb;
  privateKey: string;
  spenderAddress: string;
  amount: string;
}) {
  try {
    dto.tronweb.setPrivateKey(dto.privateKey);
    const ownerAddress = dto.tronweb.address.fromPrivateKey(dto.privateKey);
    const usdtContractAddress = USDT_CONTRACT_ADDRESS; // USDT 合約
    // --- 步驟 1: 參數格式化 ---
    // A. 處理地址：轉 Hex 並補齊 64 位
    // 注意：去掉開頭的 '41' 並在前面補 0 至 64 個字符
    const spenderHex = dto.tronweb.address
      .toHex(dto.spenderAddress)
      .substring(2)
      .padStart(64, "0");
    // B. 處理金額：處理精度 (6位) 並轉 Hex
    let amountHex;
    if (dto.amount === "UNLIMITED") {
      // 無限授權
      amountHex = "f".repeat(64);
    } else {
      // 轉為最小單位 (USDT 為 6 位小數)
      const amountInSun = BigInt(Math.floor(Number(dto.amount) * 1000000));
      amountHex = amountInSun.toString(16).padStart(64, "0");
    }
    // --- 步驟 2: 請求節點創建交易 ---
    const payload = {
      owner_address: ownerAddress,
      contract_address: usdtContractAddress,
      function_selector: "approve(address,uint256)", // 方法簽名必須完全一致
      parameter: spenderHex + amountHex, // 兩個參數拼接
      fee_limit: 100000000, // 上限 100 TRX
      call_value: 0,
      visible: true,
    };
    const transactionObject: any = await dto.tronweb.fullNode.request(
      "/wallet/triggersmartcontract",
      payload,
      "post",
    );
    if (!transactionObject.result || !transactionObject.result.result) {
      throw new Error("創建交易失敗: " + JSON.stringify(transactionObject));
    }
    // --- 步驟 3: 簽名並廣播 ---
    const signedTx = await dto.tronweb.trx.sign(transactionObject.transaction);
    const broadcastParams = await dto.tronweb.trx.sendRawTransaction(signedTx);
    if (broadcastParams.result) {
      console.log("授權成功！交易 Hash:", broadcastParams.txid);
      return broadcastParams.txid;
    } else {
      throw new Error(
        "廣播失敗: " + Buffer.from(broadcastParams.message, "hex").toString(),
      );
    }
  } catch (error) {
    console.error("Approve 流程發生錯誤:", error);
    throw error;
  }
}
