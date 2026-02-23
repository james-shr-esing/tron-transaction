export class SendTransactionDto {
  address: string;
  amount: string;
  myWallet: { ownerAddress: string; address: string; privateKey: string };
}
