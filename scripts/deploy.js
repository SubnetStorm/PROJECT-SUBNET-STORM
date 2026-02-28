const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  const StormLeaderboard = await ethers.getContractFactory("StormLeaderboard");
  const teleporterMessenger = "0x253b2784c75e510dD0fF1da844684a1aC0aa5fcf"; // Local network TeleporterMessenger
  const leaderboard = await StormLeaderboard.deploy(teleporterMessenger);

  await leaderboard.deployed();

  console.log("StormLeaderboard deployed to:", leaderboard.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });