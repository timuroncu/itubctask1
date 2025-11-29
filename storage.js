const fs = require('fs');
const path = require('path');
const Block = require('./block');
const Blockchain = require('./blockchain');

const STORAGE_FILE = path.join(__dirname, 'blockchain.json');

/**
 * Storage module handles saving and loading the blockchain to/from a JSON file.
 * This allows the blockchain to persist between application runs.
 */

/**
 * Saves the blockchain to a JSON file.
 * @param {Blockchain} blockchain - The blockchain instance to save
 */
function saveBlockchain(blockchain) {
  try {
    const data = JSON.stringify(blockchain.chain, null, 2);
    fs.writeFileSync(STORAGE_FILE, data, 'utf8');
    console.log('💾 Blockchain saved to file successfully!');
  } catch (error) {
    console.error('❌ Error saving blockchain:', error.message);
  }
}

/**
 * Loads the blockchain from a JSON file.
 * If the file doesn't exist or is invalid, returns a new blockchain.
 * @param {number} difficulty - Mining difficulty for the blockchain
 * @returns {Blockchain} - Loaded or new blockchain instance
 */
function loadBlockchain(difficulty = 2) {
  try {
    // Check if file exists
    if (!fs.existsSync(STORAGE_FILE)) {
      console.log('📂 No saved blockchain found. Creating new blockchain...');
      return new Blockchain(difficulty);
    }

    // Read and parse the file
    const data = fs.readFileSync(STORAGE_FILE, 'utf8');
    const chainData = JSON.parse(data);

    // Validate that we have an array with at least genesis block
    if (!Array.isArray(chainData) || chainData.length === 0) {
      console.log('⚠️  Invalid blockchain data. Creating new blockchain...');
      return new Blockchain(difficulty);
    }

    // Create a new blockchain and reconstruct blocks
    const blockchain = new Blockchain(difficulty);
    blockchain.chain = []; // Clear the default genesis block

    // Reconstruct each block from saved data
    chainData.forEach(blockData => {
      const block = new Block(
        blockData.blockNumber,
        blockData.timestamp,
        blockData.prevHash,
        blockData.data
      );
      block.nonce = blockData.nonce || 0;
      block.hash = blockData.hash;
      blockchain.chain.push(block);
    });

    console.log(`📂 Loaded blockchain with ${blockchain.chain.length} blocks from file.`);
    
    // Validate the loaded chain
    if (!blockchain.isChainValid()) {
      console.log('⚠️  Loaded blockchain is invalid! Creating new blockchain...');
      return new Blockchain(difficulty);
    }

    return blockchain;
  } catch (error) {
    console.error('❌ Error loading blockchain:', error.message);
    console.log('Creating new blockchain...');
    return new Blockchain(difficulty);
  }
}

/**
 * Deletes the saved blockchain file.
 */
function deleteBlockchain() {
  try {
    if (fs.existsSync(STORAGE_FILE)) {
      fs.unlinkSync(STORAGE_FILE);
      console.log('🗑️  Blockchain file deleted successfully!');
    } else {
      console.log('⚠️  No blockchain file to delete.');
    }
  } catch (error) {
    console.error('❌ Error deleting blockchain:', error.message);
  }
}

module.exports = {
  saveBlockchain,
  loadBlockchain,
  deleteBlockchain,
  STORAGE_FILE
};


