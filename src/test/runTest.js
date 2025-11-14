const path = require('path');
const { runTests } = require('@vscode/test-electron');

async function main() {
    try {
        // Путь к папке с исходным кодом расширения
        const extensionDevelopmentPath = path.resolve(__dirname, '..');
        
        // Путь к папке с тестами
        const extensionTestsPath = path.resolve(__dirname, './suite/index');
        
        // Скачать VS Code, unzip и запустить тесты
        await runTests({ 
            extensionDevelopmentPath, 
            extensionTestsPath,
            version: 'stable'
        });
    } catch (err) {
        console.error('Не удалось запустить тесты');
        process.exit(1);
    }
}

main();