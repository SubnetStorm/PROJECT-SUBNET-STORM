const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying StormLeaderboard contract...");

  // Get the contract factory
  const StormLeaderboard = await ethers.getContractFactory("StormLeaderboard");
  
  // Deploy with Teleporter messenger address (placeholder for localhost)
  const teleporterMessengerAddress = "0x253b2784c75e510dD0fF1da844684a1aC0aa5fcf";
  const stormLeaderboard = await StormLeaderboard.deploy(teleporterMessengerAddress);

  await stormLeaderboard.deployed();

  console.log("StormLeaderboard deployed to:", stormLeaderboard.address);
  console.log("Transaction hash:", stormLeaderboard.deployTransaction.hash);
  
  // Wait for a few confirmations
  await stormLeaderboard.deployTransaction.wait(1);
  
  console.log("Contract deployment confirmed!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });