# TRON Transaction Tool

## Initialization 

1. Install npm dependencies:

```shell=
npm ci
```
2. Copy the environment file template:

```shell=
cp .env.example .env
```

3. Configure environment variables in `.env`:
  - URL -> TRON Grid endpoint
  ```
  Testnet : https://nile.trongrid.io
  Mainnet : https://api.trongrid.io
  ```
  - USDT_CONTRACT_ADDRESS -> USDT contract address on TRON
  ```
  Testnet : TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf
  Mainnet : TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t
  ```
  - YOUR_ADDRESS -> Your TRON wallet address
  - YOUR_PRIVATE_KEY -> Your TRON wallet private key
⚠️ Keep this secret – do not commit it to version control.
  - TARGET_ADDRESS -> The recipient’s TRON wallet address
  - AMOUNT -> The amount to transfer

  ## Usage 

  ### Transfer USDT

  ```
  npm run usdt
  ```

   ### Transfer TRX

  ```
  npm run trx
  ```