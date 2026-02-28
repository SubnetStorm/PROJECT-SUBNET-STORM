const { Web3 } = require('web3');

async function main() {
  const web3 = new Web3('http://127.0.0.1:9654/ext/bc/nM5XbeX56a7NKBAXygjBnZF9T6pXMGDdqWYgPvX24wNz7XD2x/rpc');
  const account = web3.eth.accounts.privateKeyToAccount('0x56289e99c94b6912bfc12adc093c9b51124f0dc54e52cd517c392b6d6bacc2e8c');
  const tx = await web3.eth.sendTransaction({
    from: account.address,
    to: '0xCfbd5b0b01AF073A7d675ffd56279E1C5a378154',
    value: web3.utils.toWei('100', 'ether'),
    gas: 21000
  });
  console.log('Transaction hash:', tx.transactionHash);
}

main();