# 🔗 Simple Blockchain Console Application

A simple, educational blockchain implementation in Node.js for learning blockchain concepts.

## 📚 What is this?

This is a **console-based blockchain application** built with pure Node.js and JavaScript. It demonstrates core blockchain concepts including:

- **Blocks & Chains**: Each block contains data and is linked to the previous block
- **Cryptographic Hashing**: Using SHA-256 to ensure data integrity
- **Proof of Work**: Optional mining with difficulty adjustment
- **Chain Validation**: Detecting tampering and verifying integrity
- **Persistence**: Saving and loading blockchain from JSON files

## 🎯 Learning Goals

This project is designed for bootcamp students to understand:

1. How blocks are created and linked together
2. How hashing makes blockchain tamper-proof
3. What mining and Proof of Work means
4. How to validate blockchain integrity
5. Basic data persistence with Node.js

## 📦 Project Structure

```
itubctask1/
├── block.js          # Block class with hash calculation & mining
├── blockchain.js     # Blockchain class with chain management
├── storage.js        # JSON file persistence
├── index.js          # Interactive CLI application
├── demo.js           # Simple demo script
├── test.js           # Test suite
├── package.json      # Node.js project configuration
└── blockchain.json   # Auto-generated blockchain data (created at runtime)
```

## 🚀 Quick Start

### Prerequisites

- Node.js version 14 or higher
- No external dependencies required (uses only Node.js built-in modules)

### Installation

1. Clone or download this project
2. Navigate to the project folder in terminal:

```bash
cd itubctask1
```

3. No need to run `npm install` - this project uses only built-in Node.js modules!

### Running the Application

#### Interactive Mode (Main Application)

```bash
npm start
# or
node index.js
```

This will start an interactive menu where you can:
- Add new blocks (with or without mining)
- View the entire blockchain
- Validate blockchain integrity
- Save/load from JSON file
- Reset the blockchain

#### Demo Mode (Quick Demonstration)

```bash
npm run demo
# or
node demo.js
```

This runs a quick demo showing:
- Genesis block creation
- Adding multiple blocks
- Mining with Proof of Work
- Blockchain validation
- Tampering detection

#### Test Mode (Run All Tests)

```bash
npm run test
# or
node test.js
```

This runs a comprehensive test suite verifying all features.

## 🎓 Understanding the Code

### Block Structure

Each block contains:

```javascript
{
  blockNumber: 1,              // Sequential number (1, 2, 3, ...)
  timestamp: "2025-11-28...",  // ISO timestamp
  prevHash: "abc123...",       // Hash of previous block
  data: "Transaction data",    // Any data (string, object, etc.)
  nonce: 0,                    // Used in mining (Proof of Work)
  hash: "def456..."            // This block's hash (SHA-256)
}
```

### How Hashing Works

The hash is calculated from:
```
hash = SHA256(blockNumber + timestamp + prevHash + data + nonce)
```

This means:
- Any change to the data changes the hash
- Each block's hash depends on the previous block
- Tampering with one block breaks the entire chain

### Proof of Work (Mining)

Mining means finding a hash that starts with a certain number of zeros:

- Difficulty 1 = hash must start with "0"
- Difficulty 2 = hash must start with "00"
- Difficulty 3 = hash must start with "000"

The computer tries different `nonce` values until it finds a valid hash. This makes adding blocks computationally expensive, which is how Bitcoin prevents spam.

### Chain Validation

The blockchain is valid if:
1. Each block's hash is correctly calculated
2. Each block's `prevHash` matches the previous block's `hash`

If someone tries to change old data, the validation will fail!

## 📖 Usage Examples

### Example 1: Simple Blockchain

```javascript
const Blockchain = require('./blockchain');

// Create a new blockchain
const myChain = new Blockchain();

// Add some blocks
myChain.addBlock('Alice sends 10 coins to Bob');
myChain.addBlock('Bob sends 5 coins to Charlie');

// Display the chain
myChain.printChain();

// Validate
console.log('Is valid?', myChain.isChainValid());
```

### Example 2: With Mining

```javascript
const Blockchain = require('./blockchain');

// Create blockchain with difficulty 3
const myChain = new Blockchain(3);

// Add block with mining (this will take longer!)
myChain.addBlock('Important transaction', true);

myChain.printChain();
```

### Example 3: With Persistence

```javascript
const { loadBlockchain, saveBlockchain } = require('./storage');

// Load existing blockchain or create new one
const myChain = loadBlockchain(2);

// Add data
myChain.addBlock('New transaction');

// Save to file
saveBlockchain(myChain);
```

## 🎨 Features

### ✅ Core Features

- [x] Block class with SHA-256 hashing
- [x] Blockchain class with genesis block
- [x] Add new blocks to the chain
- [x] Display blockchain in console
- [x] Validate blockchain integrity
- [x] Detect tampering

### ✨ Bonus Features

- [x] Proof of Work (mining with difficulty)
- [x] JSON file persistence
- [x] Interactive CLI menu
- [x] Demo and test scripts
- [x] Colored console output with emojis
- [x] Automatic save on block addition

## 🧪 Testing

Run the test suite to verify everything works:

```bash
node test.js
```

This will test:
- Genesis block creation
- Adding multiple blocks
- Chain linking verification
- Hash validation
- Mining (Proof of Work)
- Tampering detection
- Save/Load functionality

## 🎯 Educational Talking Points

When presenting this code to others, emphasize:

1. **Immutability**: Once data is in a block, changing it breaks the chain
2. **Transparency**: Everyone can verify the entire history
3. **Security**: Cryptographic hashing makes tampering obvious
4. **Decentralization**: (In real blockchains, multiple copies exist)
5. **Consensus**: Mining creates agreement on which blocks are valid

## 🔧 Customization

### Change Mining Difficulty

In `index.js`, change the difficulty parameter:

```javascript
let blockchain = loadBlockchain(3); // Difficulty 3 (harder)
```

### Add Transaction Objects

Instead of strings, use objects for data:

```javascript
myChain.addBlock({
  from: 'Alice',
  to: 'Bob',
  amount: 10,
  currency: 'Coin'
});
```

### Add Timestamps to Console Output

Already included! Each block shows when it was created.

## 📚 Further Learning

To understand blockchain more deeply, research:

- **Merkle Trees**: How Bitcoin stores transactions efficiently
- **Consensus Algorithms**: Proof of Work, Proof of Stake, etc.
- **Smart Contracts**: Self-executing code on blockchain (Ethereum)
- **Distributed Systems**: How blockchains work across many computers
- **Cryptocurrency**: Digital money using blockchain technology

## 🤝 Contributing

This is an educational project. Feel free to:
- Add features (e.g., wallet system, transaction validation)
- Improve the UI (e.g., better colors, tables)
- Add more tests
- Translate comments to Turkish if needed

## 📝 License

MIT License - Free to use for learning and teaching!

## 👨‍🏫 Credits

Built for bootcamp students learning blockchain technology.

---

**Happy Learning! 🎓**


