'use client'
import React, { useState } from "react";
import { WalletButton } from "@vechain/dapp-kit-react";

const App: React.FC = () => {
  // State variables
  const [petName, setPetName] = useState("");
  const [petBreed, setPetBreed] = useState("");
  const [petAge, setPetAge] = useState<number | "">("");
  const [transferPetId, setTransferPetId] = useState<number | "">("");
  const [newOwnerAddress, setNewOwnerAddress] = useState("");
  const [viewPetId, setViewPetId] = useState<number | "">("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-800 space-y-8">
      <h1 className="text-3xl font-bold">Pet Registry Frontend</h1>
      <WalletButton/>
      {/* Register Pet */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Register a Pet</h2>
        <input
          type="text"
          placeholder="Pet Name"
          value={petName}
          onChange={(e) => setPetName(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Breed"
          value={petBreed}
          onChange={(e) => setPetBreed(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Age"
          value={petAge}
          onChange={(e) => setPetAge(Number(e.target.value))}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-green-500 text-white rounded hover:bg-green-600">
          Register Pet
        </button>
      </div>

      {/* Transfer Ownership */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Transfer Pet Ownership</h2>
        <input
          type="number"
          placeholder="Pet ID"
          value={transferPetId}
          onChange={(e) => setTransferPetId(Number(e.target.value))}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="New Owner Address"
          value={newOwnerAddress}
          onChange={(e) => setNewOwnerAddress(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Transfer Ownership
        </button>
      </div>

      {/* View Pet Owner */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">View Pet Owner</h2>
        <input
          type="number"
          placeholder="Pet ID"
          value={viewPetId}
          onChange={(e) => setViewPetId(Number(e.target.value))}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-purple-500 text-white rounded hover:bg-purple-600">
          Get Pet Owner
        </button>
      </div>
    </div>
  );
};

export default App;
