import { ethers } from "ethers";
import fs from "fs";
import path from "path";
import solc from "solc";
import dotenv from "dotenv";
dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.MONAD_RPC);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const filePath = path.resolve("contracts/AutoDCA.sol");
const source = fs.readFileSync(filePath, "utf8");

const input = {
  language: "Solidity",
  sources: { "AutoDCA.sol": { content: source } },
  settings: { outputSelection: { "*": { "*": ["abi", "evm.bytecode"] } } },
};

const output = JSON.parse(solc.compile(JSON.stringify(input)));
const contractData = output.contracts["AutoDCA.sol"].AutoDCA;

const abi = contractData.abi;
const bytecode = contractData.evm.bytecode.object;

const factory = new ethers.ContractFactory(abi, bytecode, wallet);

console.log("Deploying AutoDCA contract...");
const contract = await factory.deploy();
await contract.waitForDeployment();

const address = await contract.getAddress();
console.log("✅ Contract deployed at:", address);
