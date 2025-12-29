require('dotenv').config();

console.log('=== Лабораторная работа 8 ===');
console.log('Студент:', process.env.FIRST_NAME, process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер в списке:', process.env.NUMBER);
console.log('Текущий MODE:', process.env.MODE || 'не указан');
console.log('============================\n');

// Проверка, какой .env файл используется
if (process.env.NODE_ENV) {
  console.log(`Режим NODE_ENV: ${process.env.NODE_ENV}`);
} else {
  console.log('NODE_ENV не установлен (обычный режим)');
}

// Запуск OS модуля
require('./os');

// Демонстрация работы с файлами
const fs = require('fs');
const path = require('path');

const filesDir = path.join(__dirname, 'files');
if (!fs.existsSync(filesDir)) {
  fs.mkdirSync(filesDir);
  console.log('Папка "files" создана');
}