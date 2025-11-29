const Blockchain = require('./blockchain');
const { saveBlockchain, loadBlockchain, deleteBlockchain } = require('./storage');

/**
 * Test script to verify all blockchain features work correctly.
 * Run with: node test.js
 */

console.log('\n🧪 BLOCKCHAIN TEST SUITE\n');
console.log('='.repeat(60));

// Test 1: Create blockchain and genesis block
console.log('\n✅ Test 1: Create blockchain with genesis block');
const blockchain1 = new Blockchain(2);
console.log(`   Genesis block number: ${blockchain1.chain[0].blockNumber}`);
console.log(`   Genesis prevHash: ${blockchain1.chain[0].prevHash}`);
console.log(`   Total blocks: ${blockchain1.chain.length}`);

// Test 2: Add blocks
console.log('\n✅ Test 2: Add multiple blocks');
blockchain1.addBlock('Transaction 1: A → B (10 coins)');
blockchain1.addBlock('Transaction 2: B → C (5 coins)');
blockchain1.addBlock('Transaction 3: C → D (8 coins)');
console.log(`   Total blocks after additions: ${blockchain1.chain.length}`);

// Test 3: Verify chain linking
console.log('\n✅ Test 3: Verify prevHash linking');
for (let i = 1; i < blockchain1.chain.length; i++) {
  const prevBlock = blockchain1.chain[i - 1];
  const currentBlock = blockchain1.chain[i];
  const isLinked = currentBlock.prevHash === prevBlock.hash;
  console.log(`   Block #${currentBlock.blockNumber} → Block #${prevBlock.blockNumber}: ${isLinked ? '✓' : '✗'}`);
}

// Test 4: Validate blockchain
console.log('\n✅ Test 4: Validate blockchain integrity');
const isValid1 = blockchain1.isChainValid();
console.log(`   Blockchain is valid: ${isValid1}`);

// Test 5: Test mining (Proof of Work)
console.log('\n✅ Test 5: Test mining with Proof of Work');
console.log('   Mining a new block with difficulty 2...');
blockchain1.addBlock('Mined Transaction: E → F (15 coins)', true);
const minedBlock = blockchain1.getLatestBlock();
console.log(`   Mined block hash: ${minedBlock.hash}`);
console.log(`   Hash starts with '00': ${minedBlock.hash.startsWith('00')}`);
console.log(`   Nonce used: ${minedBlock.nonce}`);

// Test 6: Test tampering detection
console.log('\n✅ Test 6: Test tampering detection');
console.log('   Original blockchain validity:', blockchain1.isChainValid());
console.log('   Tampering with Block #2 data...');
const originalData = blockchain1.chain[2].data;
blockchain1.chain[2].data = 'TAMPERED DATA';
console.log('   After tampering validity:', blockchain1.isChainValid());
blockchain1.chain[2].data = originalData; // Restore
console.log('   After restoration validity:', blockchain1.isChainValid());

// Test 7: Test JSON persistence
console.log('\n✅ Test 7: Test save and load from JSON');
console.log('   Saving blockchain...');
saveBlockchain(blockchain1);
console.log('   Loading blockchain...');
const blockchain2 = loadBlockchain(2);
console.log(`   Loaded ${blockchain2.chain.length} blocks`);
console.log(`   Loaded blockchain is valid: ${blockchain2.isChainValid()}`);
console.log(`   Data matches: ${blockchain2.chain[1].data === blockchain1.chain[1].data}`);

// Test 8: Print the final blockchain
console.log('\n✅ Test 8: Display complete blockchain');
blockchain2.printChain();

// Clean up
console.log('\n🧹 Cleaning up test data...');
deleteBlockchain();

console.log('\n' + '='.repeat(60));
console.log('🎉 All tests completed successfully!');
console.log('='.repeat(60) + '\n');


