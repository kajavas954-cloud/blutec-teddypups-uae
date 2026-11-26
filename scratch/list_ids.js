const fs = require('fs');
const path = require('path');
['src/components', 'src/pages'].forEach(dir => {
  fs.readdirSync(dir).forEach(file => {
    if (file.endsWith('.jsx')) {
      const content = fs.readFileSync(path.join(dir, file), 'utf8');
      const matches = [...content.matchAll(/id=["']([^"']+)["']/g)];
      if (matches.length > 0) {
        console.log(file + ':', matches.map(m => m[1]).join(', '));
      }
    }
  });
});
