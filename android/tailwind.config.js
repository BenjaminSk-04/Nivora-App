const path = require('path');
const www = path.join(__dirname, 'app/src/main/assets/www');
module.exports = {
  content: [path.join(www, 'index.html'), path.join(www, 'js/*.js')],
  theme: { extend: { fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] } } }
};
