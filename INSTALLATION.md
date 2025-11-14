# Руководство по установке Hello World Extension

## Способы установки

### 1. Установка для разработки (рекомендуется для начала)

1. Скачайте или клонируйте файлы расширения в папку
2. Откройте VSCode
3. Откройте папку с расширением (`File > Open Folder`)
4. Установите зависимости:
   ```bash
   npm install
   ```
5. Нажмите `F5` для запуска нового окна VSCode с расширением
6. В новом окне найдите кнопку "Hello World" в статусной строке (внизу справа)

### 2. Создание и установка VSIX файла

1. Установите VSCE (VSCode Extension Manager):
   ```bash
   npm install -g @vscode/vsce
   ```

2. Создайте VSIX файл:
   ```bash
   npm run package
   ```
   Это создаст файл `hello-world-extension-1.0.0.vsix`

3. Установите VSIX файл в VSCode:
   - Откройте VSCode
   - Нажмите `Ctrl+Shift+P` (или `Cmd+Shift+P` на Mac)
   - Выберите "Extensions: Install from VSIX..."
   - Выберите созданный VSIX файл

## Тестирование расширения

1. После установки нажмите на кнопку "Hello World" в статусной строке
2. Или используйте горячую клавишу `Ctrl+Shift+H` (или `Cmd+Shift+H` на Mac)
3. Для просмотра консоли:
   - Откройте Developer Tools (`Help > Toggle Developer Tools`)
   - Перейдите на вкладку "Console"
   - Увидите сообщение "Hello world"

## Устранение неполадок

### Расширение не активируется
- Убедитесь, что у вас установлена версия VSCode 1.74.0 или выше
- Проверьте консоль разработчика на наличие ошибок

### Кнопка не отображается
- Перезапустите VSCode
- Проверьте, что расширение включено в настройках (`Extensions > Hello World Extension`)

### Команда не работает
- Проверьте консоль разработчика на наличие ошибок JavaScript
- Убедитесь, что команда зарегистрирована правильно

## Разработка

### Структура проекта
```
hello-world-extension/
├── package.json          # Конфигурация расширения
├── extension.js          # Основной код расширения
├── README.md             # Описание
├── CHANGELOG.md          # История изменений
├── .vscodeignore         # Файлы для исключения при публикации
├── .gitignore           # Git игнор
└── .vscode/             # Конфигурация VSCode
    ├── launch.json      # Конфигурация отладки
    ├── settings.json    # Настройки проекта
    └── tasks.json       # Задачи сборки
```

### Основные API VSCode
- `vscode.window.createStatusBarItem()` - создание элемента статусной строки
- `vscode.commands.registerCommand()` - регистрация команды
- `vscode.window.showInformationMessage()` - показ уведомлений

### Полезные ссылки
- [VSCode Extension API Documentation](https://code.visualstudio.com/api)
- [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)
- [Publishing Extensions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)