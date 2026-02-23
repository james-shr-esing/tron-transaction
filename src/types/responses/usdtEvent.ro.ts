export class usdtEventResponse {
  data: {
    block_number: number;
    block_timestamp: number;
    caller_contract_address: string;
    contract_address: string;
    event_index: number;
    event_name: string;
    result: {
      "0": string;
      "1": string;
      "2": string;
      from: string;
      to: string;
      value: string;
    };
    result_type: {
      from: string;
      to: string;
      value: string;
    };
    event: string;
    transaction_id: string;
  }[];
  success: boolean;
  meta: {
    at: number;
    page_size: number;
  };
}

/**
 * {
    "data": [
        {
            "block_number": 65121554,
            "block_timestamp": 1771828362000,
            "caller_contract_address": "TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf",
            "contract_address": "TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf",
            "event_index": 0,
            "event_name": "Transfer",
            "result": {
                "0": "0x14d5848d44161b87751410bda070f0458e7d8682",
                "1": "0xcdc3d2670e0f54c817f0b216132b88d987ceada1",
                "2": "4000000",
                "from": "0x14d5848d44161b87751410bda070f0458e7d8682",
                "to": "0xcdc3d2670e0f54c817f0b216132b88d987ceada1",
                "value": "4000000"
            },
            "result_type": {
                "from": "address",
                "to": "address",
                "value": "uint256"
            },
            "event": "Transfer(address indexed from, address indexed to, uint256 value)",
            "transaction_id": "8c52307b6290335da474a9e0235ab6abfd3a6645a8867541942be7540a58f976"
        }
    ],
    "success": true,
    "meta": {
        "at": 1771830124053,
        "page_size": 1
    }
}
 */
