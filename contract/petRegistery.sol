// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PetRegistry {
    
    struct Pet {
        string name;
        string breed;
        uint8 age;
        address owner;
    }

    uint256 public petCount;
    mapping(uint256 => Pet) public pets;

    event PetRegistered(uint256 petId, address indexed owner, string name);
    event OwnershipTransferred(uint256 petId, address indexed oldOwner, address indexed newOwner);

    /// @notice Register a new pet to the sender's address
    function registerPet(string memory _name, string memory _breed, uint8 _age) external {
        petCount++;
        pets[petCount] = Pet(_name, _breed, _age, msg.sender);
        emit PetRegistered(petCount, msg.sender, _name);
    }

    /// @notice Transfer pet ownership to another address
    function transferOwnership(uint256 _petId, address _newOwner) external {
        require(pets[_petId].owner == msg.sender, "Only the owner can transfer ownership");
        address oldOwner = pets[_petId].owner;
        pets[_petId].owner = _newOwner;
        emit OwnershipTransferred(_petId, oldOwner, _newOwner);
    }

    /// (Optional helper) View pet owner
    function getPetOwner(uint256 _petId) external view returns (address) {
        return pets[_petId].owner;
    }
}