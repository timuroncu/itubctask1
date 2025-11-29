const Block = require('./block');

/**
 * Blockchain class manages the entire chain of blocks.
 * It maintains the chain array and provides methods to add blocks and validate the chain.
 */
class Blockchain {
  constructor(difficulty = 2) {
    this.chain = [this.createGenesisBlock()];
    this.difficulty = difficulty; // Proof of Work difficulty (number of leading zeros)
  }

  /**
   * Creates the first block in the chain (Genesis Block).
   * This block has no previous block, so prevHash is "0".
   */
  createGenesisBlock() {
    const genesisBlock = new Block(
      1,
      new Date().toISOString(),
      "0",
      "Genesis Block - The beginning of the chain"
    );
    console.log('🎉 Genesis Block created!');
    return genesisBlock;
  }

  /**
   * Returns the most recent block in the chain.
   */
  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  /**
   * Adds a new block to the chain.
   * The new block's prevHash will be the hash of the current latest block.
   * @param {any} data - The data to store in the new block
   * @param {boolean} enableMining - Whether to mine the block (Proof of Work)
   */
  addBlock(data, enableMining = false) {
    const latestBlock = this.getLatestBlock();
    const newBlock = new Block(
      latestBlock.blockNumber + 1,
      new Date().toISOString(),
      latestBlock.hash,
      data
    );

    // Optional: Mine the block if Proof of Work is enabled
    if (enableMining) {
      newBlock.mineBlock(this.difficulty);
    }

    this.chain.push(newBlock);
    console.log(`✨ Block #${newBlock.blockNumber} added to the chain!`);
  }

  /**
   * Validates the entire blockchain by checking:
   * 1. Each block's hash is correctly calculated
   * 2. Each block's prevHash matches the previous block's hash
   */
  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      // Check if current block's hash is still valid
      if (currentBlock.hash !== currentBlock.calculateHash()) {
        console.log(`❌ Block #${currentBlock.blockNumber} has been tampered with!`);
        return false;
      }

      // Check if current block properly links to previous block
      if (currentBlock.prevHash !== previousBlock.hash) {
        console.log(`❌ Block #${currentBlock.blockNumber} is not properly linked!`);
        return false;
      }
    }

    return true;
  }

  /**
   * Prints the entire blockchain to the console in a readable format.
   */
  printChain() {
    console.log('\n' + '='.repeat(80));
    console.log('📦 BLOCKCHAIN - Total Blocks:', this.chain.length);
    console.log('='.repeat(80));

    this.chain.forEach((block, index) => {
      console.log(`\n[Block #${block.blockNumber}]`);
      console.log(`  📅 Timestamp:  ${block.timestamp}`);
      console.log(`  📝 Data:       ${JSON.stringify(block.data)}`);
      console.log(`  🔗 Prev Hash:  ${block.prevHash}`);
      console.log(`  #️⃣  Hash:       ${block.hash}`);
      
      if (block.nonce > 0) {
        console.log(`  ⛏️  Nonce:      ${block.nonce}`);
      }

      // Visual link to next block
      if (index < this.chain.length - 1) {
        console.log('  ⬇️');
      }
    });

    console.log('\n' + '='.repeat(80));
    console.log(`✅ Blockchain is valid: ${this.isChainValid()}`);
    console.log('='.repeat(80) + '\n');
  }
}

module.exports = Blockchain;


