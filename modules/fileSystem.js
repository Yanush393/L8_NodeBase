const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');

// === АСИНХРОННЫЕ ФУНКЦИИ ===

// 1. Запись в файл (асинхронно)
async function writeFileAsync(filePath, content) {
  try {
    await fs.writeFile(filePath, content, 'utf8');
    return { success: true, message: `Файл ${filePath} записан` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 2. Чтение из файла (асинхронно)
async function readFileAsync(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    return { success: true, content };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 3. Изменение информации в файле (перезапись)
async function updateFileAsync(filePath, newContent) {
  try {
    await fs.writeFile(filePath, newContent, 'utf8');
    return { success: true, message: `Файл ${filePath} обновлён` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 4. Удаление информации из файла (очистка)
async function clearFileAsync(filePath) {
  try {
    await fs.writeFile(filePath, '', 'utf8');
    return { success: true, message: `Файл ${filePath} очищен` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 5. Очистка "шума" из файла
async function cleanFileNoiseAsync(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    // Удаляем цифры, переводим большие буквы в маленькие
    let cleaned = content.replace(/\d/g, '');
    cleaned = cleaned.toLowerCase();
    await fs.writeFile(filePath, cleaned, 'utf8');
    return { success: true, message: `Шум из файла ${filePath} удалён` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 6. Копирование файла
async function copyFileAsync(sourcePath, destPath) {
  try {
    await fs.copyFile(sourcePath, destPath);
    return { success: true, message: `Файл скопирован из ${sourcePath} в ${destPath}` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 7. Создание папки
async function createFolderAsync(folderPath) {
  try {
    await fs.mkdir(folderPath, { recursive: true });
    return { success: true, message: `Папка ${folderPath} создана` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 8. Удаление папки
async function deleteFolderAsync(folderPath) {
  try {
    await fs.rm(folderPath, { recursive: true, force: true });
    return { success: true, message: `Папка ${folderPath} удалена` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 9. Получение всех файлов в проекте (кроме служебных)
async function getAllProjectFilesAsync(rootPath = __dirname) {
  const ignoreDirs = ['node_modules', '.git', '.vscode'];
  const ignoreFiles = ['.env', '.gitignore', 'package-lock.json'];
  
  const result = [];

  async function scanDir(currentPath) {
    const items = await fs.readdir(currentPath, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(currentPath, item.name);
      
      if (item.isDirectory()) {
        if (!ignoreDirs.includes(item.name)) {
          await scanDir(fullPath);
        }
      } else {
        if (!ignoreFiles.includes(item.name)) {
          result.push(fullPath);
        }
      }
    }
  }
  
  await scanDir(rootPath);
  return result;
}

// 10. Удаление всех файлов и папок в проекте (кроме служебных)
async function cleanProjectAsync(rootPath = __dirname) {
  const files = await getAllProjectFilesAsync(rootPath);
  
  for (const file of files) {
    try {
      await fs.unlink(file);
    } catch (error) {
      console.log(`Не удалось удалить ${file}: ${error.message}`);
    }
  }
  
  return { success: true, message: `Проект очищен, удалено ${files.length} файлов` };
}


// 1. Запись в файл (синхронно)
function writeFileSync(filePath, content) {
  try {
    fsSync.writeFileSync(filePath, content, 'utf8');
    return { success: true, message: `Файл ${filePath} записан (синхронно)` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 2. Чтение из файла (синхронно)
function readFileSync(filePath) {
  try {
    const content = fsSync.readFileSync(filePath, 'utf8');
    return { success: true, content };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// И так далее для всех функций...
// Для экономии места оставим только асинхронные, но в лабе нужно обе версии

// === СИНХРОННЫЕ ФУНКЦИИ (полный набор) ===

// 1. Запись в файл (синхронно)
function writeFileSync(filePath, content) {
  try {
    fsSync.writeFileSync(filePath, content, 'utf8');
    return { success: true, message: `Файл ${filePath} записан (синхронно)` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 2. Чтение из файла (синхронно)
function readFileSync(filePath) {
  try {
    const content = fsSync.readFileSync(filePath, 'utf8');
    return { success: true, content };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 3. Изменение информации в файле (синхронно)
function updateFileSync(filePath, newContent) {
  try {
    fsSync.writeFileSync(filePath, newContent, 'utf8');
    return { success: true, message: `Файл ${filePath} обновлён (синхронно)` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 4. Удаление информации из файла (синхронно)
function clearFileSync(filePath) {
  try {
    fsSync.writeFileSync(filePath, '', 'utf8');
    return { success: true, message: `Файл ${filePath} очищен (синхронно)` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 5. Очистка "шума" из файла (синхронно)
function cleanFileNoiseSync(filePath) {
  try {
    const content = fsSync.readFileSync(filePath, 'utf8');
    let cleaned = content.replace(/\d/g, '');
    cleaned = cleaned.toLowerCase();
    fsSync.writeFileSync(filePath, cleaned, 'utf8');
    return { success: true, message: `Шум из файла ${filePath} удалён (синхронно)` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 6. Копирование файла (синхронно)
function copyFileSync(sourcePath, destPath) {
  try {
    fsSync.copyFileSync(sourcePath, destPath);
    return { success: true, message: `Файл скопирован из ${sourcePath} в ${destPath} (синхронно)` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 7. Создание папки (синхронно)
function createFolderSync(folderPath) {
  try {
    fsSync.mkdirSync(folderPath, { recursive: true });
    return { success: true, message: `Папка ${folderPath} создана (синхронно)` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 8. Удаление папки (синхронно)
function deleteFolderSync(folderPath) {
  try {
    fsSync.rmSync(folderPath, { recursive: true, force: true });
    return { success: true, message: `Папка ${folderPath} удалена (синхронно)` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 9. Получение всех файлов в проекте (синхронно)
function getAllProjectFilesSync(rootPath = __dirname) {
  const ignoreDirs = ['node_modules', '.git', '.vscode'];
  const ignoreFiles = ['.env', '.gitignore', 'package-lock.json'];
  
  const result = [];

  function scanDir(currentPath) {
    const items = fsSync.readdirSync(currentPath, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(currentPath, item.name);
      
      if (item.isDirectory()) {
        if (!ignoreDirs.includes(item.name)) {
          scanDir(fullPath);
        }
      } else {
        if (!ignoreFiles.includes(item.name)) {
          result.push(fullPath);
        }
      }
    }
  }
  
  scanDir(rootPath);
  return result;
}

// 10. Удаление всех файлов и папок в проекте (синхронно)
function cleanProjectSync(rootPath = __dirname) {
  const files = getAllProjectFilesSync(rootPath);
  
  for (const file of files) {
    try {
      fsSync.unlinkSync(file);
    } catch (error) {
      console.log(`Не удалось удалить ${file}: ${error.message}`);
    }
  }
  
  return { success: true, message: `Проект очищен (синхронно), удалено ${files.length} файлов` };
}
module.exports = {
  // Экспортируем всё
  // Асинхронные функции
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  clearFileAsync,
  cleanFileNoiseAsync,
  copyFileAsync,
  createFolderAsync,
  deleteFolderAsync,
  getAllProjectFilesAsync,
  cleanProjectAsync,
  
  // Синхронные функции
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanFileNoiseSync,
  copyFileSync,
  createFolderSync,
  deleteFolderSync,
  getAllProjectFilesSync,
  cleanProjectSync

};