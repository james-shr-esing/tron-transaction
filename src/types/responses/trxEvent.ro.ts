export class trxEventResponse {
  blockID: string;
  block_header: {
    raw_data: {
      number: number;
      txTrieRoot: string;
      witness_address: string;
      parentHash: string;
      version: number;
      timestamp: number;
    };
    witness_signature: string;
  };
  transactions: {
    ret: {
      contractRet: string;
    }[];
    signature: string[];
    txID: string;
    raw_data: {
      contract: {
        parameter: {
          value: {
            amount: number;
            owner_address: string;
            to_address: string;
          };
          type_url: string;
        };
        type: string; // TransferContract, TriggerSmartContract
      }[];
      ref_block_bytes: string;
      ref_block_hash: string;
      expiration: number;
      timestamp: number;
    };
    raw_data_hex: string;
  }[];
}

/**
 * {
    "blockID": "0000000003e1ade1063171acb8bf39c45f8aae200751640a939668672534ecdd",
    "block_header": {
        "raw_data": {
            "number": 65121761,
            "txTrieRoot": "c046db7f8198baa5fb94b902b90d08c6da39cf579c02a923d7cf7b255f9b0005",
            "witness_address": "TEp1ru7opCexkbFM9ChK6DFfL2XFSfUo2N",
            "parentHash": "0000000003e1ade0098c8ab72c857822321f33a9bc28a0bd6e38786c320768df",
            "version": 34,
            "timestamp": 1771828989000
        },
        "witness_signature": "1d8dab7f0417036bfc1de0cf63a365629c624a121c7dde7b80e7b24d776bbbac6693e4b8c9c30ec2e57fbc6ec613c8c6e125ab7b11cb05c166e2ab53214b8b1400"
    },
    "transactions": [
        {
            "ret": [
                {
                    "contractRet": "SUCCESS"
                }
            ],
            "signature": [
                "4ecab8b71b1cd4f3d5a734d45793e5243d06e5c5ee94710eba8cf6baccb7915d5b73e56435fd3f92869879cfcaf6c461ddf8b2201a67cd7a15c0bb60eda081cb1b"
            ],
            "txID": "06b7fe703ba336485e060011bd80df08b18cdb37d193880cef753d6fb859bb16",
            "raw_data": {
                "contract": [
                    {
                        "parameter": {
                            "value": {
                                "amount": 4000000,
                                "owner_address": "TBsNJNUaXDef6cdZW4gehE5CtAD7fsNu3L",
                                "to_address": "TUjC7KwQFT4dwNeReTLbbt5CLEQkuGg1xo"
                            },
                            "type_url": "type.googleapis.com/protocol.TransferContract"
                        },
                        "type": "TransferContract"
                    }
                ],
                "ref_block_bytes": "ade0",
                "ref_block_hash": "098c8ab72c857822",
                "expiration": 1771829046000,
                "timestamp": 1771828986000
            },
            "raw_data_hex": "0a02ade02208098c8ab72c85782240f0d5f6c9c8335a68080112640a2d747970652e676f6f676c65617069732e636f6d2f70726f746f636f6c2e5472616e73666572436f6e747261637412330a154114d5848d44161b87751410bda070f0458e7d8682121541cdc3d2670e0f54c817f0b216132b88d987ceada1188092f401709081f3c9c833"
        }
    ]
}
 */
