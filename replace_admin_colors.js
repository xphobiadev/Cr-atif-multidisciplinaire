const fs = require('fs');
const path = require('path');

const replaceInFiles = (dir) => {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            replaceInFiles(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');

            // Replace cyan/violet colors with the accent design tokens
            content = content.replace(/text-cyan-400/g, 'text-[var(--accent)]');
            content = content.replace(/bg-cyan-500\/10/g, 'bg-[var(--accent)] 500/10');
            content = content.replace(/bg-gradient-to-br from-cyan-400 to-violet-500/g, 'bg-[linear-gradient(135deg,var(--accent),#4F46E5)]');
            content = content.replace(/text-violet-400/g, 'text-indigo-400');
            content = content.replace(/bg-violet-500\/20/g, 'bg-indigo-500/20');
            content = content.replace(/hover:bg-violet-500/g, 'hover:bg-indigo-500');
            content = content.replace(/border-cyan-400/g, 'border-[var(--accent)]');
            content = content.replace(/cyan/g, 'accent'); // replace tailwind dynamic bindings if any

            fs.writeFileSync(fullPath, content, 'utf8');
        }
    }
};

replaceInFiles('c:\\portfolio\\next-app\\src\\components\\admin\\tabs');
console.log('Admin tabs replacement finished.');
