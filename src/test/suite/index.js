const path = require('path');
const Mocha = require('mocha');
const { glob } = require('glob');

// Создаем экземпляр Mocha
const mocha = new Mocha({
    ui: 'tdd',
    color: true
});

const testsRoot = path.resolve(__dirname, '..');

// Добавляем все тестовые файлы
glob('**/*.test.js', { cwd: testsRoot })
    .then(ignore => {
        ignore.forEach(f => mocha.addFile(path.join(testsRoot, f)));
    })
    .then(() => {
        return new Promise((c, e) => {
            mocha.run(failures => {
                if (failures) {
                    e(new Error(`${failures} тестов не прошли проверку`));
                } else {
                    c();
                }
            });
        });
    })
    .then(() => console.log('✅ Все тесты прошли успешно!'))
    .catch(err => {
        console.error(err);
        process.exit(1);
    });