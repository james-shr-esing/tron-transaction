export class TronGridTransactionResponse {
  result: {
    result: boolean;
  };
  transaction: {
    visible: boolean;
    txID: string;
    raw_data: {
      contract: TransactionContract[];
      ref_block_bytes: string;
      ref_block_hash: string;
      expiration: number;
      fee_limit: number;
      timestamp: number;
    };
    raw_data_hex: string;
  };
}

class TransactionContract {
  parameter: {
    value: {
      data: string;
      owner_address: string;
      contract_address: string;
    };
    type_url: string;
  };
  type: string;
}
