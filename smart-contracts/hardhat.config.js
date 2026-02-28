require("@nomiclabs/hardhat-waffle");

module.exports = {
  solidity: "0.8.0",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337
    },
    subnetstorm: {
      url: "http://127.0.0.1:9654/ext/bc/nM5XbeX56a7NKBAXygjBnZF9T6pXMGDdqWYgPvX24wNz7XD2x/rpc",
      chainId: 99999,
      accounts: ["0x56289e99c94b6912bfc12adc093c9b51124f0dc54e52cd517c392b6d6bacc2e8"]
    }
  }
};