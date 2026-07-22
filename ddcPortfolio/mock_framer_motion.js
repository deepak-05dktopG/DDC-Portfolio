import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const directoryPath = path.join(__dirname, 'src');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

const filePaths = [];
walkDir(directoryPath, function (filePath) {
    if (filePath.endsWith('.jsx') || filePath.endsWith('.tsx') || filePath.endsWith('.js')) {
        filePaths.push(filePath);
    }
});

filePaths.forEach(filePath => {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace <motion.div with <div
    content = content.replace(/<motion\.([a-zA-Z0-9]+)/g, '<$1');
    // Replace </motion.div> with </div>
    content = content.replace(/<\/motion\.([a-zA-Z0-9]+)>/g, '</$1>');

    // Actually, to make it really simple and NOT break syntax, we can leave the props (they will just be ignored by normal DOM elements except maybe it triggers a React warning for unrecognized props like `initial` or `animate` which is fine). Or we can replace them carefully.
    // The easiest is just:
    // content = content.replace(/import\s+.*?\s+from\s+['"]framer-motion['"];?/g, '');
    // content = content.replace(/import\s+.*?\s+from\s+['"]motion\/react['"];?/g, '');

    // If we leave props like `initial={{opacity: 0}}`, React complains about unrecognized props but it works and isn't animated!
    // To keep mobile fast without syntax errors: Let's remove them but with a regex that captures the curly braces correctly.

    // But wait, the easiest way to disable Framer Motion totally is to modify index.js or just not touch the source but provide an empty stub for framer-motion!
    // Wow! If we mock framer motion to do nothing, we don't have to touch a single file, and no react warnings!!

});
