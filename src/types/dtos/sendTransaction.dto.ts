export class SendTransactionDto {
  address: string;
  amount: string;
  myWallet: { address: string; privateKey: string };
}