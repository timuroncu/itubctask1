const crypto = require('crypto');

/**
 * Block class represents a single block in the blockchain.
 * Each block contains data and is linked to the previous block via prevHash.
 */
class Block {
  constructor(blockNumber, timestamp, prevHash, data) {
    this.blockNumber = blockNumber;
    this.timestamp = timestamp;
    this.prevHash = prevHash;
    this.data = data;
    this.nonce = 0; // Used for mining (Proof of Work)
    this.hash = this.calculateHash();
  }

  /**
   * Calculates the SHA256 hash of the block based on its properties.
   * This makes the block tamper-proof.
   */
  calculateHash() {
    const blockData = 
      this.blockNumber + 
      this.timestamp + 
      this.prevHash + 
      JSON.stringify(this.data) + 
      this.nonce;
    
    return crypto
      .createHash('sha256')
      .update(blockData)
      .digest('hex');
  }

  /**
   * Mining function: implements Proof of Work.
   * Keeps changing the nonce until the hash starts with the required number of zeros.
   * @param {number} difficulty - Number of leading zeros required
   */
  mineBlock(difficulty) {
    // Create target string: "000..." based on difficulty
    const target = '0'.repeat(difficulty);
    
    console.log(`⛏️  Mining block ${this.blockNumber}...`);
    
    // Keep trying different nonce values until hash meets difficulty requirement
    while (this.hash.substring(0, difficulty) !== target) {
      this.nonce++;
      this.hash = this.calculateHash();
    }
    
    console.log(`✅ Block mined! Hash: ${this.hash} (nonce: ${this.nonce})`);
  }
}

module.exports = Block;


