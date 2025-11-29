const Blockchain = require('./blockchain');
const { saveBlockchain, loadBlockchain, deleteBlockchain } = require('./storage');

/**
 * Main entry point for the Blockchain Console Application.
 * This file provides an interactive CLI menu for users to interact with the blockchain.
 */

// Load or create blockchain (with difficulty = 2 for mining)
let blockchain = loadBlockchain(2);

/**
 * Displays the main menu and handles user input.
 * Uses basic readline for simplicity (can be upgraded to inquirer).
 */
function showMenu() {
  console.log('\n' + '━'.repeat(60));
  console.log('🔗 BLOCKCHAIN CONSOLE APPLICATION');
  console.log('━'.repeat(60));
  console.log('1️⃣  Add new block (without mining)');
  console.log('2️⃣  Add new block (with mining - Proof of Work)');
  console.log('3️⃣  Show entire blockchain');
  console.log('4️⃣  Validate blockchain');
  console.log('5️⃣  Save blockchain to file');
  console.log('6️⃣  Reset blockchain (delete saved data)');
  console.log('7️⃣  Exit');
  console.log('━'.repeat(60));
}

/**
 * Simple readline interface for getting user input.
 */
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

/**
 * Asks a question and returns the answer via callback.
 */
function askQuestion(question, callback) {
  rl.question(question, (answer) => {
    callback(answer);
  });
}

/**
 * Main menu loop.
 */
function mainLoop() {
  showMenu();
  askQuestion('\n👉 Choose an option (1-7): ', (choice) => {
    handleChoice(choice.trim());
  });
}

/**
 * Handles the user's menu choice.
 */
function handleChoice(choice) {
  switch (choice) {
    case '1':
      // Add block without mining
      askQuestion('\n📝 Enter data for the new block: ', (data) => {
        if (data.trim()) {
          blockchain.addBlock(data, false);
          saveBlockchain(blockchain);
        } else {
          console.log('⚠️  Data cannot be empty!');
        }
        mainLoop();
      });
      break;

    case '2':
      // Add block with mining (Proof of Work)
      askQuestion('\n📝 Enter data for the new block: ', (data) => {
        if (data.trim()) {
          console.log(`⛏️  Mining with difficulty ${blockchain.difficulty}...`);
          blockchain.addBlock(data, true);
          saveBlockchain(blockchain);
        } else {
          console.log('⚠️  Data cannot be empty!');
        }
        mainLoop();
      });
      break;

    case '3':
      // Show blockchain
      blockchain.printChain();
      mainLoop();
      break;

    case '4':
      // Validate blockchain
      console.log('\n🔍 Validating blockchain...');
      const isValid = blockchain.isChainValid();
      if (isValid) {
        console.log('✅ Blockchain is valid and intact!');
      } else {
        console.log('❌ Blockchain has been tampered with!');
      }
      mainLoop();
      break;

    case '5':
      // Save blockchain
      saveBlockchain(blockchain);
      mainLoop();
      break;

    case '6':
      // Reset blockchain
      askQuestion('\n⚠️  Are you sure you want to reset? (yes/no): ', (confirm) => {
        if (confirm.toLowerCase() === 'yes') {
          deleteBlockchain();
          blockchain = new Blockchain(2);
          console.log('✅ Blockchain reset successfully!');
        } else {
          console.log('❌ Reset cancelled.');
        }
        mainLoop();
      });
      break;

    case '7':
      // Exit
      console.log('\n👋 Goodbye! Your blockchain has been saved.\n');
      rl.close();
      process.exit(0);
      break;

    default:
      console.log('\n❌ Invalid option. Please choose 1-7.');
      mainLoop();
      break;
  }
}

// Start the application
console.log('\n🚀 Starting Blockchain Console Application...\n');
mainLoop();


