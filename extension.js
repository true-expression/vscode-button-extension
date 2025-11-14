const vscode = require('vscode');

/**
 * Активация расширения
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('Hello World Extension активировано');

    // Создаем элемент в статусной строке
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.command = 'helloWorld.sayHello';
    statusBarItem.text = '$(globe) Hello World';
    statusBarItem.tooltip = 'Нажмите для вывода Hello World';
    statusBarItem.show();

    // Регистрируем команду
    const disposable = vscode.commands.registerCommand('helloWorld.sayHello', function () {
        // Выводим "Hello world" в stdout (консоль расширений)
        console.log('Hello world');
        
        // Также показываем уведомление пользователю
        vscode.window.showInformationMessage('Hello world!');
    });

    // Добавляем в контекст для правильной очистки
    context.subscriptions.push(disposable);
    context.subscriptions.push(statusBarItem);

    // Показываем приветственное сообщение при активации
    vscode.window.showInformationMessage('Hello World Extension готово к работе! Нажмите кнопку в статусной строке.');
}

/**
 * Деактивация расширения
 */
function deactivate() {
    console.log('Hello World Extension деактивировано');
}

module.exports = {
    activate,
    deactivate
};