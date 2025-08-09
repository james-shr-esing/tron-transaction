export class TronTransactionInfoResponse {
  id: string;
  fee: number;
  blockNumber: number;
  blockTimeStamp: number;
  contractResult: string[];
  contract_address: string;
  receipt: {
    energy_usage: number;
    origin_energy_usage: number;
    energy_usage_total: number;
    net_fee: number;
    result: string; //  "SUCCESS" ,"OUT_OF_ENERGY","REVERT"
     energy_penalty_total: number;
  };
  result?: string; // "FAILED"
  resMessage?: string;
  log: {
    address: string;
    topics: string[];
    data: string;
  }[];
}