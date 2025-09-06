/**
 * @type import('hardhat/config').HardhatUserConfig
 */

require("dotenv").config();
require("@nomiclabs/hardhat-ethers");

const { API_URL, PRIVATE_KEY } = process.env;

module.exports = {
   defaultNetwork: "sepolia",
   networks: {
     hardhat: {
     },
     sepolia: {
       url: "https://sepolia.infura.io/v3/<key>",
       accounts: [privateKey1, privateKey2, ...]
     }
   },
   solidity: {
     version: "0.8.24",
     settings: {
       optimizer: {
         enabled: true,
         runs: 200
       }
     }
   },
   paths: {
     sources: "./contracts",
     tests: "./test",
     cache: "./cache",
     artifacts: "./artifacts"
   },
   mocha: {
     timeout: 40000
   }
 }
