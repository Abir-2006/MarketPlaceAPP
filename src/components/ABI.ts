export const ABI = [
    {
    name: 'mintNFT',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs : [ { internalType: 'string', name: 'name', type: 'string' }, { internalType: 'string', name: 'description', type: 'string' }],
    outputs: []
  },
  {
    name: 'tokenbuy',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs : [ { internalType: 'uint256', name: 'amountOfTokens', type: 'uint256' }],
    outputs: []
  },
  {
  name: "checkBalance",
  type: "function",
  stateMutability: "view",
  inputs: [
    { "internalType": "address", "name": "user", "type": "address" }
  ],
  outputs: [
    { "internalType": "uint256", "name": "", "type": "uint256" }
  ]
},
{
    name: 'getAllNFTs',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [
      {
        internalType: 'struct YourContractName.NFTMetadata[]', // Replace with your actual Contract Name
        name: '',
        type: 'tuple[]', // This tells wagmi it's an array of objects
        components: [
          {
            name: 'name',
            type: 'string',
          },
          {
            name: 'description',
            type: 'string',
          },
        ],
      },
    ],
  },
  {
  name: "approve",
  type: "function",
  stateMutability: "nonpayable",
  inputs: [
    { "internalType": "address", "name": "to", "type": "address" },
    { "internalType": "uint256", "name": "tokenId", "type": "uint256" }
  ],
  outputs: []
},
{
  name: "sellNFT",
  type: "function",
  stateMutability: "external",
  inputs: [
    {
      internalType: "uint256",
      name: "tokenId",
      type: "uint256"
    },
    {
      internalType: "uint256",
      name: "price",
      type: "uint256"
    }
  ],
  outputs: []
},
{
  name: "alvailableNFTs",
  type: "function",
  stateMutability: "view",
  inputs: [],
  outputs: [
    {
      components: [
        { internalType: "uint256", "name": "tokenId", "type": "uint256" },
        { internalType: "address", "name": "seller", "type": "address" },
        { internalType: "uint256", "name": "price", "type": "uint256" },
        { internalType: "bool", "name": "isSold", "type": "bool" }
      ],
    internalType: "struct MarketPlace.List[]",
    name: "",
    type: "tuple[]"
    }
  ]
},
{
  name: "buyNFT",
  type: "function",
  stateMutability: "external",
  inputs: [{ "internalType": "uint256", "name": "tokenId", "type": "uint256" }],
  outputs: []
},
{
  name: "getNFTsofOwner",
  type: "function",
  stateMutability: "view",
  inputs: [],
  outputs: [
    {
      components: [
        {
          internalType: "uint256",
          name: "tokenId",
          type: "uint256",
        },
        {
          components: [
            {
              internalType: "string",
              name: "name",
              type: "string"
            },
            {
              internalType: "string",
              name: "description",
              type: "string"
            }
          ],
          internalType: "struct NFTMetadata",
          name: "nftmetadata",
          type: "tuple"
        }
      ],
      internalType: "struct id_metadata[]",
      name: "",
      type: "tuple[]"
    }
  ]
}

]