const os = require('os');
require('dotenv').config();

// a. Основная информация об ОС
function getOSInfo() {
  console.log('=== Информация об ОС ===');
  console.log('Платформа:', os.platform());
  console.log('Архитектура:', os.arch());
  console.log('Версия ОС:', os.version());
  console.log('Имя хоста:', os.hostname());
  console.log('Главная директория:', os.homedir());
  console.log('Свободная память:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
  console.log('Всего памяти:', (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), 'GB');

  // Сетевые интерфейсы
  const nets = os.networkInterfaces();
  console.log('\nСетевые интерфейсы:');
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`  ${name}: ${net.address}`);
      }
    }
  }
  console.log('========================\n');
}

// b. Проверка свободной памяти (> 4GB)
function checkMemory() {
  const freeMemGB = os.freemem() / 1024 / 1024 / 1024;
  console.log(`Свободная память: ${freeMemGB.toFixed(2)} GB`);
  if (freeMemGB > 4) {
    console.log('✅ Памяти больше 4GB');
    return true;
  } else {
    console.log('⚠️  Памяти меньше 4GB');
    return false;
  }
}

// c. Проверка режима доступа
function checkAccessMode() {
  const mode = process.env.MODE || '';
  console.log(`Текущий режим доступа: ${mode}`);
  
  if (mode === 'admin' || mode === 'ADMIN') {
    console.log('✅ Доступ разрешен (admin режим)');
    getOSInfo();
    return true;
  } else if (mode === 'user' || mode === 'USER') {
    console.log('⚠️  Доступ ограничен (user режим)');
    // В режиме user показываем только базовую инфу
    console.log('Платформа:', os.platform());
    console.log('Имя хоста:', os.hostname());
    return false;
  } else {
    console.log('❌ Неизвестный режим доступа');
    return false;
  }
}

// Экспорт функций
module.exports = {
  getOSInfo,
  checkMemory,
  checkAccessMode
};

// Запуск при импорте
console.log('=== OS модуль запущен ===');
checkAccessMode();
checkMemory();