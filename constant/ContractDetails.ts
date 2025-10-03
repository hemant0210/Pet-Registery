export const CONTRACT_ADDRESS="0xacad78af2439f9488768ce927ddb5ae3cd202c92"
export const CONTRACT_ABI=[
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""petId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""oldOwner"",
        ""type"": ""address""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""newOwner"",
        ""type"": ""address""
      }
    ],
    ""name"": ""OwnershipTransferred"",
    ""type"": ""event""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""petId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""owner"",
        ""type"": ""address""
      },
      {
        ""indexed"": false,
        ""internalType"": ""string"",
        ""name"": ""name"",
        ""type"": ""string""
      }
    ],
    ""name"": ""PetRegistered"",
    ""type"": ""event""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_petId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""getPetOwner"",
    ""outputs"": [
      {
        ""internalType"": ""address"",
        ""name"": """",
        ""type"": ""address""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [],
    ""name"": ""petCount"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""pets"",
    ""outputs"": [
      {
        ""internalType"": ""string"",
        ""name"": ""name"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""breed"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""uint8"",
        ""name"": ""age"",
        ""type"": ""uint8""
      },
      {
        ""internalType"": ""address"",
        ""name"": ""owner"",
        ""type"": ""address""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""string"",
        ""name"": ""_name"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""_breed"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""uint8"",
        ""name"": ""_age"",
        ""type"": ""uint8""
      }
    ],
    ""name"": ""registerPet"",
    ""outputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_petId"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""address"",
        ""name"": ""_newOwner"",
        ""type"": ""address""
      }
    ],
    ""name"": ""transferOwnership"",
    ""outputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  }
]