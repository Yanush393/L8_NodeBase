const fsModule = require('./modules/fileSystem');
const path = require('path');

async function test() {
  console.log('=== Тест синхронных и асинхронных функций ===\n');
  
  const testFile = path.join(__dirname, 'files', 'sync_test.txt');
  
  // Синхронная запись
  console.log('1. Синхронная запись:');
  const syncWrite = fsModule.writeFileSync(testFile, 'Тест синхронно 123');
  console.log(syncWrite.message);
  
  // Синхронное чтение
  const syncRead = fsModule.readFileSync(testFile);
  console.log('Синхронное чтение:', syncRead.content);
  
  // Асинхронная запись
  console.log('\n2. Асинхронная запись:');
  const asyncWrite = await fsModule.writeFileAsync(testFile, 'Тест асинхронно 456');
  console.log(asyncWrite.message);
  
  // Асинхронное чтение
  const asyncRead = await fsModule.readFileAsync(testFile);
  console.log('Асинхронное чтение:', asyncRead.content);
  
  console.log('\n✅ Все функции работают!');
}

test();