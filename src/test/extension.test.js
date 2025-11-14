const assert = require('assert');

/**
 * Пример теста для расширения Hello World
 * 
 * Этот тест показывает базовую структуру тестирования расширений VSCode
 */
suite('Hello World Extension Tests', function () {

    test('Hello World should be defined', function () {
        // Проверяем, что расширение можно импортировать
        const extension = require('../extension');
        assert.ok(extension.activate);
        assert.ok(extension.deactivate);
    });

    test('Extension should export activate function', function () {
        const extension = require('../extension');
        assert.strictEqual(typeof extension.activate, 'function');
    });

    test('Extension should export deactivate function', function () {
        const extension = require('../extension');
        assert.strictEqual(typeof extension.deactivate, 'function');
    });
});