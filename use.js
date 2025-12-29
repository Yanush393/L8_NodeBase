const { sortStringsIgnoreSpaces } = require('./modules/stringSorter');
const { fetchData } = require('./modules/dataLoader');
const fsModule = require('./modules/fileSystem');
const path = require('path');
const bcrypt = require('bcrypt');

async function main() {
  console.log('=== Демонстрация кастомных модулей ===\n');

  // 1. Демонстрация модуля сортировки строк
  console.log('1. Сортировка строк (игнорируем пробелы):');
  const strings = ['Янушкевич Максим', 'Иванов Иван', 'Петрова Анна', 'Сидоров'];
  const sorted = sortStringsIgnoreSpaces(strings);
  console.log('Исходный:', strings);
  console.log('Отсортированный:', sorted);
  console.log();

  // 2. Демонстрация модуля загрузки данных
  console.log('2. Загрузка данных с JSONPlaceholder:');
  const usersResult = await fetchData('https://jsonplaceholder.typicode.com/users');
  
  if (usersResult.error) {
    console.log('Ошибка загрузки:', usersResult.error);
  } else {
    console.log(`Загружено пользователей: ${usersResult.data.length}`);
    console.log('Статус загрузки:', usersResult.isLoading ? 'Загружается...' : 'Завершено');
    
    // Берём первые 3 имени для примера
    const firstThreeNames = usersResult.data.slice(0, 3).map(u => u.name);
    console.log('Первые 3 имени:', firstThreeNames);
  }
  console.log();

  // 3. Демонстрация модуля работы с файловой системой
  console.log('3. Работа с файловой системой:');
  
  const testDir = path.join(__dirname, 'files', 'test');
  
  // Создаём тестовую папку
  const createResult = await fsModule.createFolderAsync(testDir);
  console.log(createResult.message);
  
  // Создаём файл
  const testFile = path.join(testDir, 'test.txt');
  await fsModule.writeFileAsync(testFile, 'Hello 123 WORLD!');
  console.log('Файл создан:', testFile);
  
  // Читаем файл
  const readResult = await fsModule.readFileAsync(testFile);
  if (readResult.success) {
    console.log('Содержимое файла:', readResult.content);
  }
  
  // Очищаем шум
  await fsModule.cleanFileNoiseAsync(testFile);
  const cleanedResult = await fsModule.readFileAsync(testFile);
  if (cleanedResult.success) {
    console.log('После очистки шума:', cleanedResult.content);
  }
  console.log();

  // 4. Демонстрация bcrypt (шифрование 13 паролей)
  console.log('4. Шифрование 13 паролей с помощью bcrypt:');
  const passwords = [
    'password1', 'admin123', 'qwerty', '123456',
    'letmein', 'welcome', 'monkey', 'sunshine',
    'password', 'abc123', 'football', 'hello',
    'secret'
  ];

  const encryptionTimes = [];

  for (let i = 0; i < passwords.length; i++) {
    const start = Date.now();
    const hash = await bcrypt.hash(passwords[i], 10);
    const end = Date.now();
    const time = end - start;
    
    encryptionTimes.push(time);
    console.log(`Пароль ${i + 1} ("${passwords[i]}"): ${time} мс`);
  }

  console.log('\nАнализ времени шифрования:');
  console.log(`Самое быстрое: ${Math.min(...encryptionTimes)} мс`);
  console.log(`Самое медленное: ${Math.max(...encryptionTimes)} мс`);
  console.log(`Среднее время: ${(encryptionTimes.reduce((a, b) => a + b, 0) / encryptionTimes.length).toFixed(2)} мс`);
  console.log('Вывод: Время разное из-за разной сложности паролей и асинхронной работы bcrypt.');
  console.log();

  // 5. Создание структуры папок как в задании
  console.log('5. Создание структуры папок users:');
  const usersDir = path.join(__dirname, 'files', 'users');
  await fsModule.createFolderAsync(usersDir);
  
  const namesFile = path.join(usersDir, 'names.txt');
  const emailsFile = path.join(usersDir, 'emails.txt');
  
  if (usersResult.data.length > 0) {
    // Записываем имена
    const names = usersResult.data.map(u => u.name).join('\n');
    await fsModule.writeFileAsync(namesFile, names);
    
    // Записываем email
    const emails = usersResult.data.map(u => u.email).join('\n');
    await fsModule.writeFileAsync(emailsFile, emails);
    
    console.log('Файлы созданы:');
    console.log('-', namesFile);
    console.log('-', emailsFile);
    
    // Показываем первые 2 записи
    const sampleNames = usersResult.data.slice(0, 2).map(u => u.name);
    console.log('Пример имён:', sampleNames.join(', '));
  }
  
  console.log('\n=== Демонстрация завершена ===');
  console.log('Проверь папку files/ для созданных файлов.');
}

// Запускаем главную функцию
main().catch(console.error);