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

    let modified = false;

    if (content.match(/framer-motion|aos/i)) {
        // Replace <motion.div with <div, </motion.div> with </div>
        content = content.replace(/<motion\.([a-zA-Z0-9]+)/g, '<$1');
        content = content.replace(/<\/motion\.([a-zA-Z0-9]+)>/g, '</$1>');

        // Remove common framer-motion props
        const propsToRemove = [
            /initial=\{[^}]*\}/g,
            /animate=\{[^}]*\}/g,
            /transition=\{[^}]*\}/g,
            /whileHover=\{[^}]*\}/g,
            /whileTap=\{[^}]*\}/g,
            /variants=\{[^}]*\}/g,
            /viewport=\{[^}]*\}/g,
            /whileInView=\{[^}]*\}/g,
            /exit=\{[^}]*\}/g,
            /layoutId="[^"]*"/g,
            /layout=\{[^}]*\}/g,
            /layout\s/g,
            /data-aos="[^"]*"/g,
            /data-aos-delay="[^"]*"/g,
            /data-aos-duration="[^"]*"/g,
        ];

        propsToRemove.forEach(regex => {
            content = content.replace(regex, '');
        });

        // Remove imports
        content = content.replace(/import\s+.*?\s+from\s+['"]framer-motion['"];?\n?/g, '');
        content = content.replace(/import\s+AOS\s+from\s+['"]aos['"];?\n?/g, '');
        content = content.replace(/import\s+gsap\s+from\s+['"]gsap['"];?\n?/g, '');
        content = content.replace(/import\s+\{[^}]*\}\s+from\s+['"]framer-motion['"];?\n?/g, '');

        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Processed', filePath);
    }
});
