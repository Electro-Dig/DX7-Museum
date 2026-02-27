const fs = require('fs');
const path = require('path');

const storiesDir = path.join('c:/Users/yunlo/OneDrive/001-Project/ÔÓÏî¹¤¾ß/DX7/stories');
const files = fs.readdirSync(storiesDir).filter(f => f.endsWith('.html'));

let allIssues = [];
for (const file of files) {
  const content = fs.readFileSync(path.join(storiesDir, file), 'utf-8');
  const lines = content.split('\n');
  lines.forEach((line, i) => {
    if (line.includes('?') && !line.includes('family=') && !line.includes('?v=') && !line.includes('?utm')) {
      allIssues.push(file + ':' + (i+1) + ': ' + line.trim());
    }
  });
}
console.log(allIssues.join('\n'));
