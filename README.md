# TRON Transaction Tool

處理 TRON 區塊鏈的 TRX 與 USDT 簽名交易工具，支援轉帳、儲值、代付手續費及查詢餘額等功能。

## Initialization

1. Install npm dependencies:

```shell
npm ci
```

2. Copy the environment file template:

```shell
cp .env.example .env
```

3. Configure environment variables in `.env`:

- `URL` → TRON Grid endpoint

  | Network | URL                        |
  | ------- | -------------------------- |
  | Testnet | `https://nile.trongrid.io` |
  | Mainnet | `https://api.trongrid.io`  |

- `USDT_CONTRACT_ADDRESS` → USDT contract address on TRON

  | Network | Address                              |
  | ------- | ------------------------------------ |
  | Testnet | `TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf` |
  | Mainnet | `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t` |

- `TREASURY_ADDRESS` → Treasury 錢包地址
- `TREASURY_PRIVATE_KEY` → Treasury 錢包私鑰
  ⚠️ Keep this secret – do not commit it to version control.
- `SOURCE_ADDRESS` → Source 錢包地址（接收儲值 / 發起轉帳）
- `SOURCE_PRIVATE_KEY` → Source 錢包私鑰
- `TARGET_ADDRESS` → Target 收款方錢包地址
- `AMOUNT` → 轉帳金額

## Usage

### USDT 交易

| Command                 | Description                                        |
| ----------------------- | -------------------------------------------------- |
| `npm run usdt`          | Source 直接轉帳 USDT 給 Target（自付手續費）       |
| `npm run usdt:deposit`  | Treasury 儲值 USDT 進 Source 錢包                  |
| `npm run usdt:delegate` | Source 轉帳 USDT 給 Target，由 Treasury 代付手續費 |

### TRX 交易

| Command               | Description                      |
| --------------------- | -------------------------------- |
| `npm run trx`         | Source 直接轉帳 TRX 給 Target    |
| `npm run trx:deposit` | Treasury 儲值 TRX 進 Source 錢包 |

### 代付手續費授權

```shell
npm run approve
```

執行簽名，授權 Treasury 代付 Source 的 USDT 交易手續費（需在 `usdt:delegate` 前執行）。

### 查詢餘額

```shell
npm run balance
```

查詢錢包的 TRX 與 USDT 餘額。
