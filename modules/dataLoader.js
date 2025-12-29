const https = require('https');

// Функция загрузки данных с JSONPlaceholder
async function fetchData(url) {
  return new Promise((resolve, reject) => {
    const result = {
      data: [],
      isLoading: true,
      error: null
    };

    https.get(url, (response) => {
      let data = '';

      response.on('data', (chunk) => {
        data += chunk;
      });

      response.on('end', () => {
        result.isLoading = false;
        try {
          result.data = JSON.parse(data);
          resolve(result);
        } catch (err) {
          result.error = err.message;
          resolve(result);
        }
      });
    }).on('error', (err) => {
      result.isLoading = false;
      result.error = err.message;
      resolve(result);
    });
  });
}

// Экспортируем функцию
module.exports = { fetchData };