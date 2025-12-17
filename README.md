# VueJS 3 + TypeScript + Vite + TailwindCSS + Битрикс/Битрикс 24

## Инструкция по использованию

### ВНИМАНИЕ будет работать только на современных и актуальных OS, на мертвых OS даже не пробуйте запускать - не заработает.

В целом можно использовать для любого PHP проекта - не обязательно на битриксе. Постарался сделать максимально универсально.

1) Клонируем данный репозиторий в директорию `/local/vuejs_components` (`vuejs_components` - это просто как пример названия, на самом деле директория может быть абсолютно любая), командой`git clohe `
2) Создаем файл `.env` и вставляем туда все содержимое файла `.env.example` или то, что написано ниже
```env
# URL адрес сайта
HOST=domen.ru
# Протокол (http или https)
PROTCOL=https
# Порт на котором будет работать Vite
PORT=5173
# Публичная директория - в ней юудет сборка
PUBLIC_DIRECTORY=public
# Дериктория для сборки
BUILD_DIRECTORY=build
# Финальный URL адрес (не советую тут ничего менять)
APP_URL="${PROTCOL}://${HOST}"
```
3) Редактируем файл `.env` под себя.
4) Выполняем команду в консоли сервера (туда, куда склонировали репозиторий) `npm install`
5) Далее создаем тестовую `php` страницу со следующим содержимым - в сборке уже есть тестовый компонент
```php
<?php
require($_SERVER['DOCUMENT_ROOT'].'/bitrix/header.php');

// ВНИМАНИЕ подключение хелпера
// Подключение лучше всего вынести в init.php, но для теста и так сойдет
require_once $_SERVER['DOCUMENT_ROOT'].'/local/vuejs_components/helper/Vite.php';
?>

    <?php // Тут может быть любой селектор - не обязательно id, но для теста сойдет ?>
    <div id="app"></div>
    <?php
    // Пример с пропсами
    Vite::setProps([
            'test' => 'Тестовый параметр'
    ]);

    // И также пропсы можно прокинуть непосредственно во время подключения JS файла
    Vite::asset(['resources/js/app.ts'], [
            'test2' => 'Тестовый параметр 2'
    ]);
    ?>

<?php
require($_SERVER['DOCUMENT_ROOT'].'/bitrix/footer.php');
```
6) Должен появится тестовый компонент
7) Для того, что бы IDE давала подсказки можно (и нужно) установить зависимости себе на ПК той же командой `npm install`
8) Также возможно сервер будет блочить порт `5173` открыть его можно в Битрикс ВМ следующей командой
```bash
firewall-cmd --add-port=5173/tcp --permanent
firewall-cmd --reload
```

## Запуск DEV режима
В этом режиме, если все настроено правильно при изменении/создании компонентов страница будет меняться без перезагрузки - это максимально удобно при разработке.<br><br>
Чтобы запустить DEV режим нужно в той директории, куда клонировали репозиторий выполнить команду
`npm run dev`

## Сборка
Чтобы запустить сборку нужно в той директории, куда клонировали репозиторий выполнить команду
`npm run build`

### Стандартное описание от Vite 
This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 
`<script setup>` SFCs, check out the 
[script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the 
[Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).
