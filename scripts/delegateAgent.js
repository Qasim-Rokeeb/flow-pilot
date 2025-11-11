import { ethers } from "ethers";
import dotenv from "dotenv";
dotenv.config();

const abi = [
  "function delegateAgent(address _agent) external",
  "function revokeAgent() external",
  "function agent() view returns (address)"
];

const provider = new ethers.JsonRpcProvider(process.env.MONAD_RPC);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS"; // replace this
const contract = new ethers.Contract(contractAddress, abi, wallet);

console.log("Delegating agent...");
const tx = await contract.delegateAgent(wallet.address);
await tx.wait();

console.log("✅ Delegation successful. Agent:", await contract.agent());
