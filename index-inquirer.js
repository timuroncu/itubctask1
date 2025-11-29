const inquirer = require('inquirer');
const Blockchain = require('./blockchain');
const { saveBlockchain, loadBlockchain, deleteBlockchain } = require('./storage');

/**
 * Enhanced CLI using inquirer for a better user experience.
 * 
 * Installation: npm install inquirer@8.2.5
 * Run with: node index-inquirer.js
 * 
 * Note: Using inquirer v8 for CommonJS compatibility
 */

// Load or create blockchain
let blockchain = loadBlockchain(2);

/**
 * Main menu choices
 */
const MENU_CHOICES = [
  { name: '➕ Add new block (without mining)', value: 'add' },
  { name: '⛏️  Add new block (with mining - Proof of Work)', value: 'mine' },
  { name: '📋 Show entire blockchain', value: 'show' },
  { name: '✅ Validate blockchain', value: 'validate' },
  { name: '💾 Save blockchain to file', value: 'save' },
  { name: '🔄 Change mining difficulty', value: 'difficulty' },
  { name: '🗑️  Reset blockchain', value: 'reset' },
  new inquirer.Separator(),
  { name: '🚪 Exit', value: 'exit' }
];

/**
 * Display welcome banner
 */
function showWelcome() {
  console.clear();
  console.log('\n' + '═'.repeat(70));
  console.log('🔗  BLOCKCHAIN CONSOLE APPLICATION  🔗'.padStart(45));
  console.log('═'.repeat(70));
  console.log('Current blockchain status:'.padStart(40));
  console.log(`  • Total blocks: ${blockchain.chain.length}`);
  console.log(`  • Mining difficulty: ${blockchain.difficulty}`);
  console.log(`  • Chain valid: ${blockchain.isChainValid() ? '✅ Yes' : '❌ No'}`);
  console.log('═'.repeat(70) + '\n');
}

/**
 * Main menu function
 */
async function mainMenu() {
  showWelcome();

  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to do?',
      choices: MENU_CHOICES
    }
  ]);

  await handleAction(action);
}

/**
 * Handle user's menu choice
 */
async function handleAction(action) {
  switch (action) {
    case 'add':
      await addBlock(false);
      break;
    case 'mine':
      await addBlock(true);
      break;
    case 'show':
      blockchain.printChain();
      await pressEnterToContinue();
      break;
    case 'validate':
      validateBlockchain();
      await pressEnterToContinue();
      break;
    case 'save':
      saveBlockchain(blockchain);
      await pressEnterToContinue();
      break;
    case 'difficulty':
      await changeDifficulty();
      break;
    case 'reset':
      await resetBlockchain();
      break;
    case 'exit':
      console.log('\n👋 Goodbye! Blockchain saved automatically.\n');
      process.exit(0);
      break;
  }

  // Loop back to main menu
  await mainMenu();
}

/**
 * Add a new block (with or without mining)
 */
async function addBlock(enableMining) {
  const { data } = await inquirer.prompt([
    {
      type: 'input',
      name: 'data',
      message: '📝 Enter data for the new block:',
      validate: (input) => input.trim() !== '' || 'Data cannot be empty!'
    }
  ]);

  console.log('\n⏳ Adding block...\n');
  blockchain.addBlock(data, enableMining);
  saveBlockchain(blockchain);
  
  console.log('\n✅ Block added successfully!');
  await pressEnterToContinue();
}

/**
 * Validate the blockchain
 */
function validateBlockchain() {
  console.log('\n🔍 Validating blockchain...\n');
  const isValid = blockchain.isChainValid();
  
  if (isValid) {
    console.log('✅ Blockchain is valid and intact!');
    console.log('   All blocks are properly linked and hashes are correct.');
  } else {
    console.log('❌ Blockchain integrity compromised!');
    console.log('   The chain has been tampered with or corrupted.');
  }
}

/**
 * Change mining difficulty
 */
async function changeDifficulty() {
  const { newDifficulty } = await inquirer.prompt([
    {
      type: 'number',
      name: 'newDifficulty',
      message: '⚙️  Enter new mining difficulty (1-5):',
      default: blockchain.difficulty,
      validate: (input) => {
        if (input >= 1 && input <= 5) return true;
        return 'Please enter a number between 1 and 5';
      }
    }
  ]);

  blockchain.difficulty = newDifficulty;
  console.log(`\n✅ Mining difficulty changed to ${newDifficulty}`);
  await pressEnterToContinue();
}

/**
 * Reset the blockchain
 */
async function resetBlockchain() {
  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: '⚠️  Are you sure you want to reset the blockchain? This cannot be undone.',
      default: false
    }
  ]);

  if (confirm) {
    deleteBlockchain();
    blockchain = new Blockchain(blockchain.difficulty);
    console.log('\n✅ Blockchain reset successfully! Starting fresh with genesis block.');
  } else {
    console.log('\n❌ Reset cancelled.');
  }
  
  await pressEnterToContinue();
}

/**
 * Wait for user to press Enter
 */
async function pressEnterToContinue() {
  await inquirer.prompt([
    {
      type: 'input',
      name: 'continue',
      message: '\nPress Enter to continue...'
    }
  ]);
}

/**
 * Start the application
 */
async function start() {
  console.log('\n🚀 Starting Blockchain Console Application...\n');
  await mainMenu();
}

// Check if inquirer is installed
try {
  start();
} catch (error) {
  if (error.code === 'MODULE_NOT_FOUND') {
    console.error('\n❌ Error: inquirer module not found!');
    console.log('\n📦 Please install it with:');
    console.log('   npm install inquirer@8.2.5\n');
    console.log('💡 Or use the basic version:');
    console.log('   node index.js\n');
    process.exit(1);
  } else {
    console.error('\n❌ Unexpected error:', error.message);
    process.exit(1);
  }
}


