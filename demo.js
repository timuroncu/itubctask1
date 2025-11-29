const Blockchain = require('./blockchain');

/**
 * Simple demo script to show how the blockchain works.
 * Run with: node demo.js
 */

console.log('\n🚀 BLOCKCHAIN DEMO - Starting...\n');

// Create a new blockchain with difficulty 2 (for mining demo)
const myBlockchain = new Blockchain(2);

console.log('\n📋 Step 1: Genesis block has been created automatically\n');

// Add some blocks without mining
console.log('📋 Step 2: Adding blocks without mining...\n');
myBlockchain.addBlock('Ahmet sends 5 coins to Mehmet');
myBlockchain.addBlock('Mehmet sends 3 coins to Ayşe');
myBlockchain.addBlock('Ayşe sends 7 coins to Can');

// Show the blockchain
console.log('\n📋 Step 3: Displaying the blockchain...');
myBlockchain.printChain();

// Demonstrate mining
console.log('\n📋 Step 4: Adding a block WITH mining (Proof of Work)...\n');
myBlockchain.addBlock('Can sends 2 coins to Zeynep', true);

// Show the blockchain again
console.log('\n📋 Step 5: Displaying the blockchain with mined block...');
myBlockchain.printChain();

// Demonstrate validation
console.log('\n📋 Step 6: Validating the blockchain...');
console.log(`Blockchain is valid: ${myBlockchain.isChainValid()}\n`);

// Demonstrate tampering detection
console.log('📋 Step 7: Demonstrating tampering detection...');
console.log('   Attempting to change data in Block #2...\n');
myBlockchain.chain[2].data = 'Hacked data - Mehmet sends 1000 coins to hacker!';
console.log(`   Blockchain is valid after tampering: ${myBlockchain.isChainValid()}\n`);

console.log('✅ Demo completed!\n');

