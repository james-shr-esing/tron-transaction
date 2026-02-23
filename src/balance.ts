import { TronWeb } from "tronweb";
import {
  URL,
  USDT_CONTRACT_ADDRESS,
  TREASURY_ADDRESS,
  SOURCE_ADDRESS,
  TARGET_ADDRESS,
} from "./config";

const tronweb = new TronWeb({ fullHost: URL });

async function checkTRXBalance(walletAddress: string) {
  try {
    const address = walletAddress;
    tronweb.setAddress(address);
    const balance = await tronweb.trx.getBalance(address);
    const formattedBalance = tronweb.toBigNumber(balance).div(1e6); // 將餘額轉換為可讀格式
    return formattedBalance.toString();
  } catch (error) {
    console.error("查詢 TRX 餘額失敗:", error);
  }
}

// checkUSDTBalance
async function checkUSDTBalance(walletAddress: string) {
  try {
    const address = walletAddress;
    tronweb.setAddress(address);
    // 獲取 USDT 合約
    const contract = await tronweb.contract().at(USDT_CONTRACT_ADDRESS);

    // 查詢指定地址的 USDT 餘額
    const balance = (await contract.methods.balanceOf(address).call()) as any;

    // 顯示餘額（USDT 的精度是 6 位小數）
    const formattedBalance = tronweb.toBigNumber(balance).div(1e6); // 將餘額轉換為可讀格式
    // console.log({ balance, formattedBalance });
    // console.log(`USDT 餘額: ${formattedBalance.toString()} USDT`);
    return formattedBalance.toString();
  } catch (error) {
    console.error("查詢 USDT 餘額失敗:", error);
  }
}

async function main() {
  const checkAddressList = [TREASURY_ADDRESS, SOURCE_ADDRESS, TARGET_ADDRESS];
  for (const address of checkAddressList) {
    const trxBalance = await checkTRXBalance(address);
    const usdtBalance = await checkUSDTBalance(address);
    console.log({ address, trxBalance, usdtBalance });
  }
}

main();
