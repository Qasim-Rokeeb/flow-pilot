import { ethers } from "ethers";
import dotenv from "dotenv";
dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.MONAD_RPC);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

console.log("Connected to Monad Testnet as:", await wallet.getAddress());
