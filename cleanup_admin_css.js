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

            // Fix broken node script strings
            content = content.replace(/bg-\[var\(--accent\)\] 500\/5/g, 'bg-[rgba(108,99,255,0.05)]');
            content = content.replace(/bg-\[var\(--accent\)\] 500\/10/g, 'bg-[rgba(108,99,255,0.1)]');
            content = content.replace(/bg-\[var\(--accent\)\] 500\/20/g, 'bg-[rgba(108,99,255,0.2)]');
            content = content.replace(/bg-\[var\(--accent\)\] 500\/40/g, 'bg-[rgba(108,99,255,0.4)]');
            content = content.replace(/bg-\[var\(--accent\)\] 950\/20/g, 'bg-[rgba(10.8,9.9,25.5,0.2)]'); // deep indigo
            content = content.replace(/border-l-cyan-400/g, 'border-l-[var(--accent)]');
            content = content.replace(/shadow-\[.*rgba\(0,240,255,0\.05\)\]/g, 'shadow-[0_8px_32px_var(--accent-glow)]');
            content = content.replace(/text-cyan-300/g, 'text-rose-300'); // alternative to cyan

            fs.writeFileSync(fullPath, content, 'utf8');
        }
    }
};

replaceInFiles('c:\\portfolio\\next-app\\src\\components\\admin\\tabs');
console.log('Cleanup successful');
