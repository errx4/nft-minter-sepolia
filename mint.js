// mint.js
const ethers = require('ethers');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter your Private Key: ', async (privateKey) => {
    rl.question('Enter NFT Contract Address: ', async (nftAddress) => {
        rl.question('Enter how many NFTs to mint: ', async (count) => {
            try {
                const provider = new ethers.providers.JsonRpcProvider('https://eth-sepolia.api.onfinality.io/rpc?apikey=93d71d29-fa04-45b8-b574-3b4acb2856d5');
                const wallet = new ethers.Wallet(privateKey, provider);

                const abi = [
                    "function mint() public",
                ];
                const nftContract = new ethers.Contract(nftAddress, abi, wallet);

                console.log(`Minting ${count} NFTs...`);
                for (let i = 0; i < parseInt(count); i++) {
                    let tx = await nftContract.mint();
                    console.log(`Mint ${i + 1} sent: ${tx.hash}`);
                    await tx.wait();
                    console.log(`Mint ${i + 1} confirmed!`);
                }

                rl.close();
            } catch (err) {
                console.error("Error:", err);
                rl.close();
            }
        });
    });
});
