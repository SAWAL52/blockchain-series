

const {ethers}= require("ethers");
const wallet = ethers.Wallet.createRandom();
console.log("Address: ",wallet.address);
console.log("Phrase: ",wallet.mnemonic.phrase);
console.log("Public Key: ", wallet.signingKey.publicKey);
console.log("Private Key: ", wallet.privateKey);