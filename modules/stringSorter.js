// Модуль сортировки строк без учёта пробелов
function sortStringsIgnoreSpaces(strings) {
  if (!Array.isArray(strings)) {
    throw new Error('Ожидается массив строк');
  }

  return strings.sort((a, b) => {
    // Убираем пробелы для сравнения
    const aWithoutSpaces = a.replace(/\s+/g, '');
    const bWithoutSpaces = b.replace(/\s+/g, '');
    
    // Сравниваем без учёта регистра
    return aWithoutSpaces.localeCompare(bWithoutSpaces, 'ru', { sensitivity: 'base' });
  });
}

// Экспортируем функцию
module.exports = { sortStringsIgnoreSpaces };