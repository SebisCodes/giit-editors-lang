/* Ukrainian texts of the TOML editor: the bar, the work area (code, tree,
   value, insert, convert, schema), its dialogs and messages, and the
   problems found in the code. What all editors share is in
   common.js; how the dictionaries are used is described in
   i18n.js. Names of documents, keys and values stay as they are: the
   patterns copy them into the Ukrainian text. */

import { formatTime, formatThousands, getPlural } from './format.js';

/* Ukrainian plural: getPlural(5, 'рядок', 'рядки', 'рядків') -> 'рядків' (1, 21 … / 2-4, 22-24 … / the rest) */

/* "1,234" -> "1 234" (Ukrainian thousands separator: a no-break space) */

/* "1.5 KB" -> "1,5 КБ" */
const UNIT = { B: 'Б', KB: 'КБ', MB: 'МБ', GB: 'ГБ' };
/**
 * Translates a size with its unit ("1.5 KB").
 * @param {string} s - the English size text.
 * @returns {string} the text in the language.
 */
const formatSizeUnit = s => s.replace(/^([\d.]+) (B|KB|MB|GB)$/, (x, v, u) => `${v.replace('.', ',')} ${UNIT[u]}`);
/* "1,234 bytes" / "1.5 KB" -> Ukrainian number and unit */
/**
 * Translates the unit of a size text ("123 bytes").
 * @param {string} s - the English size text.
 * @returns {string} the text in the language.
 */
const formatSize = s => {
    const m = /^([\d,]+) bytes$/.exec(s);
    return m ? `${formatThousands(m[1])} ${getPlural(m[1], 'байт', 'байти', 'байтів')}` : formatSizeUnit(s);
};

/* When a document was last changed (files.js): "just now", "5 min ago", "Oct 25, 2026" … */

/* Reasons a ZIP could not be opened: the editor's own words are English (app.js) */
const ZIP = {};
/* Words inside messages */
const TYPE = { string: 'рядок', number: 'число', boolean: 'логічне', null: 'null', object: 'об’єкт', array: 'масив', integer: 'ціле число' };

export default {
    text: {
        /* ---------- Problems at their exact place ---------- */
        "This directive (%…) is unknown or written wrongly - most files need none": "Ця директива (%…) невідома або записана неправильно - більшості файлів директиви не потрібні",
        "An anchor or tag stands before the \"-\" or \"?\" - put it after them": "Якір або тег стоїть перед «-» чи «?» - поставте його після них",
        "A block list or mapping cannot stand inside [ ] or { } - write it in flow style there": "Блоковий список чи відображення не може стояти всередині [ ] або { } - запишіть його там у потоковому стилі",
        "A key that is a list or mapping becomes text in most programs": "Ключ, що є списком або відображенням, у більшості програм стає текстом",
        "The aliases expand to too many values": "Псевдоніми розгортаються в забагато значень",
        "A \",\" or \":\" is missing between the entries": "Між записами бракує «,» або «:»",
        "A space is missing after \":\" - write \"key: value\"": "Після «:» бракує пробілу - пишіть «ключ: значення»",
        "A space is missing before # - a comment starts after a space": "Перед # бракує пробілу - коментар починається після пробілу",
        "A \"-\" is missing at the start of this item": "На початку цього елемента бракує «-»",
        "A space is missing after the anchor or tag": "Після якоря або тегу бракує пробілу",
        "A \":\" is missing after this key": "Після цього ключа бракує «:»",
        "The items of a list start in one column - line up this \"-\" with the one above": "Елементи списку починаються в одному стовпці - вирівняйте цей «-» за верхнім",
        "A line with --- is missing after the directives (%…)": "Після директив (%…) бракує рядка з ---",
        "An anchor or alias that ends with \":\" is unclear - put a space before the \":\"": "Якір або псевдонім, що закінчується на «:», неоднозначний - поставте пробіл перед «:»",
        "This tag is unknown - its value is read as it is written": "Цей тег невідомий - його значення читається так, як записане",
        "The string ends at the quote before this text - write a ' inside '…' as '', or a \" inside \"…\" as \\\"": "Рядок закінчується на лапці перед цим текстом - пишіть ' всередині '…' як '', а \" всередині \"…\" як \\\"",
        "This line is indented deeper than the line above, whose key already has a value - line it up with that key": "Цей рядок має більший відступ, ніж рядок вище, ключ якого вже має значення - вирівняйте його за цим ключем",
        "This line has no \":\" - a mapping writes \"key: value\", a list \"- value\"": "У цьому рядку немає «:» - відображення пишеться як «ключ: значення», список як «- значення»",
        'A comma is missing between the entries': 'Між записами бракує коми',
        /* ---------- Template placeholders (?template=): views of the tree, box, side panel ---------- */
        'Show or hide the side panel': 'Показати або сховати бічну панель',
        'Examples': 'Приклади',
        'Template': 'Шаблон',
        'The template with its placeholders as written': 'Шаблон із заповнювачами в початковому вигляді',
        'Placeholders': 'Заповнювачі',
        'The placeholders of the template - a click on one puts its tag at the cursor': 'Заповнювачі шаблону - клацання вставляє відповідний тег у позицію курсора',
        'Shown': 'Показано',
        'Hidden': 'Приховано',
        'View of the tree': 'Вигляд дерева',
        'The data filled with the examples': 'Дані, заповнені прикладами',
        'The examples could not be filled in - the tree shows the template': 'Не вдалося підставити приклади - дерево показує шаблон',
        'This part shows an example - change it in the template view or in the code': 'Ця частина показує приклад - змініть її у вигляді шаблону або в коді',
        "Protect the CSV export against spreadsheet formulas; plain signed numbers remain unchanged.": "Захищати експорт CSV від формул електронних таблиць; прості числа зі знаком не змінюються.",
        /* ---------- Top bar ---------- */
        'TOML Editor - home': 'Редактор TOML - на головну',
        'TOML Editor': 'Редактор TOML',
        'JSON Editor': 'Редактор JSON',
        'File': 'Файл',
        'My documents (Ctrl+O)': 'Мої документи (Ctrl+O)',
        'My documents': 'Мої документи',
        'New document, or start this one over': 'Новий документ або почати цей заново',
        'New': 'Новий',
        'New blank document': 'Новий порожній документ',
        'An empty document - your other documents stay as they are':
            'Порожній документ - інші ваші документи залишаться без змін',
        'Two services with ports and a volume': 'Два сервіси з портами й томом',
        'GitHub workflow': 'Робочий процес GitHub',
        'Run the tests on every push': 'Запускати тести під час кожного push',
        'Kubernetes': 'Об’єкти Kubernetes',
        'A deployment and a service: two documents': 'Deployment і service: два документи',
        'OpenAPI': 'Опис OpenAPI',
        'The start of an API description': 'Початок опису API',
        'Table': 'Таблиця',
        'A list of mappings - converts to CSV': 'Список відображень - перетворюється на CSV',
        'Docker Compose': 'Файл Docker Compose',
        'The welcome example': 'Вітальний приклад',
        'Shows what the editor can do': 'Показує, що вміє редактор',
        'Start this document over': 'Почати цей документ заново',
        'Empties the data - "Undo" brings it back': 'Очищає дані - «Скасувати» поверне їх',
        'Open a YAML file from your computer (JSON, CSV and XML files are converted; you can also drag a file into the window)':
            'Відкрити файл YAML з комп’ютера (файли JSON, CSV і XML перетворюються; файл можна й перетягнути у вікно)',
        'Open file…': 'Відкрити файл…',
        'Undo the last change (Ctrl+Z)': 'Скасувати останню зміну (Ctrl+Z)',
        'Undo': 'Скасувати',
        'Redo the change you just undid (Ctrl+Y)': 'Повторити скасовану зміну (Ctrl+Y)',
        'Redo': 'Повторити',
        'Output': 'Вивід',
        'Color theme': 'Колірна тема',
        'Light theme': 'Світла тема',
        'Dark theme': 'Темна тема',
        'Same as your system setting': 'Як у налаштуваннях системи',
        'Automatic theme (system setting)': 'Автоматична тема (налаштування системи)',
        'Let any AI write in this editor': 'Нехай будь-який ШІ пише в цьому редакторі',
        'AI Assistant': 'ШІ-асистент',
        'Save to your own server and embed the editor in your website':
            'Збереження на ваш сервер і вбудовування редактора у ваш сайт',
        'Save to server': 'На сервер',
        'How it works and keyboard shortcuts (?)': 'Як це працює і поєднання клавіш (?)',
        'Help': 'Довідка',
        'Save the document as a .toml file (Ctrl+S)': 'Зберегти документ як файл .toml (Ctrl+S)',
        'Download .toml': 'Завантажити .toml',
        'JSON, CSV and more (Ctrl+E)': 'JSON, CSV та інше (Ctrl+E)',
        'Export…': 'Експорт…',

        /* ---------- Views and work area ---------- */
        'View': 'Вигляд',
        'Edit': 'Правка',
        'Tree': 'Дерево',
        'Value': 'Значення',
        'TOML code': 'Код TOML',
        'Copy the code to the clipboard': 'Скопіювати код у буфер обміну',
        'Copy code': 'Копіювати код',
        'Copy': 'Копіювати',
        'The same indentation everywhere; comments stay (Ctrl+Shift+F)':
            'Однакові відступи всюди; коментарі залишаються (Ctrl+Shift+F)',
        'The same indentation everywhere; comments stay': 'Однакові відступи всюди; коментарі залишаються',
        'Format': 'Форматувати',
        'Drag to change the width of the code area': 'Перетягніть, щоб змінити ширину області коду',
        'Drag to change the width': 'Перетягніть, щоб змінити ширину',
        'Unfold everything': 'Розгорнути все',
        'Fold everything': 'Згорнути все',
        'Add an entry: into the selected object or array, otherwise after the selected entry':
            'Додати запис: у вибраний об’єкт або масив, інакше після вибраного запису',
        'Add an entry': 'Додати запис',
        'Duplicate the selected entry': 'Дублювати вибраний запис',
        'Duplicate': 'Дублювати',
        'Move the selected entry up (Alt+Up)': 'Перемістити вибраний запис угору (Alt+Up)',
        'Move up': 'Угору',
        'Move the selected entry down (Alt+Down)': 'Перемістити вибраний запис униз (Alt+Down)',
        'Move down': 'Униз',
        'Remove the selected entry (Delete)': 'Видалити вибраний запис (Delete)',
        'Remove': 'Видалити',
        'The type of the selected value - choosing another one changes it': 'Тип вибраного значення - вибір іншого змінює його',
        'Type': 'Тип',
        'string': 'рядок',
        'number': 'число',
        'boolean': 'логічне',
        'null': 'null (порожньо)',
        'object': 'об’єкт',
        'array': 'масив',
        'alias': 'аліас',
        'Search keys and values': 'Пошук ключів і значень',
        'Previous match (Shift+Enter)': 'Попередній збіг (Shift+Enter)',
        'Previous match': 'Попередній збіг',
        'Next match (Enter)': 'Наступний збіг (Enter)',
        'Next match': 'Наступний збіг',
        'The data as a tree: click a key or a value to change it':
            'Дані у вигляді дерева: клацніть ключ або значення, щоб змінити його',
        'Copy the path of the selected value': 'Скопіювати шлях вибраного значення',
        'Copy path': 'Копіювати шлях',
        'Side panel': 'Бічна панель',
        'The selected key and value': 'Вибраний ключ і значення',
        'New entries and pieces of code': 'Нові записи й фрагменти коду',
        'Insert': 'Вставка',
        'Format the document, or convert it to another format': 'Відформатувати документ або перетворити його на інший формат',
        'Convert': 'Конвертер',
        'Check the data against a JSON Schema': 'Перевірити дані за JSON Schema',
        'Schema': 'Схема',
        'Open it here': 'Відкрити тут',
        'Drop the file here': 'Перетягніть файл сюди',

        /* Inside the tree */
        'Key': 'Ключ',
        'Anchor': 'Якір',
        'Alias': 'Аліас',
        'empty': 'порожньо',
        'No data yet': 'Даних поки немає',
        'Empty document': 'Порожній документ',

        /* Problems above the code */
        'Hide': 'Сховати',
        'Show': 'Показати',

        /* ---------- Value tab ---------- */
        'Click a key or a value in the tree.': 'Клацніть ключ або значення в дереві.',
        'The document has no data yet.': 'У документі поки немає даних.',
        'Path': 'Шлях',
        'Apply': 'Застосувати',
        'Add after it': 'Додати після',
        'Anchor:': 'Якір:',
        'Alias of the anchor:': 'Аліас якоря:',

        /* ---------- Insert tab ---------- */
        'Add to the selected value': 'Додати до вибраного значення',
        'Into the selected object or array, otherwise after the selected entry. One step for Undo.':
            'У вибраний об’єкт або масив, інакше після вибраного запису. Один крок для «Скасувати».',
        'Text': 'Текст',
        'A new string': 'Новий рядок',
        'Number': 'Число',
        'A new number': 'Нове число',
        'True / false': 'Істина / хиба',
        'A new boolean': 'Нове логічне значення',
        'Empty (null)': 'Порожньо (null)',
        'A new null': 'Новий null',
        'Object { }': 'Об’єкт { }',
        'A new empty object': 'Новий порожній об’єкт',
        'Array [ ]': 'Масив [ ]',
        'A new empty array': 'Новий порожній масив',
        'At the cursor in the code': 'Біля курсора в коді',
        'Key and value': 'Ключ і значення',
        'One entry of a mapping': 'Один запис відображення',
        'Nested mapping': 'Вкладений ключ',
        'A key with keys below it': 'Ключ із ключами під ним',
        'List item': 'Елемент списку',
        'One item of a sequence': 'Один елемент послідовності',
        'List': 'Список',
        'A key with a list below it': 'Ключ зі списком під ним',
        'Text block (|)': 'Блок тексту (|)',
        'Several lines, kept as they are': 'Кілька рядків, зберігаються як є',
        'Folded text (>)': 'Згорнутий (>)',
        'Several lines, joined into one': 'Кілька рядків, з’єднуються в один',
        'Anchor and alias': 'Якір і аліас',
        'Values defined once (&) and used again (*, <<)': 'Значення, задані один раз (&) і використані знову (*, <<)',
        'Next document (‑‑‑)': 'Документ (‑‑‑)',
        'A further document in the same file': 'Ще один документ у тому самому файлі',
        'Comment (#)': 'Коментар (#)',
        'A comment': 'Коментар',
        'Today\'s date': 'Сьогоднішня дата',
        'The date as YYYY-MM-DD': 'Дата у форматі РРРР-ММ-ДД',
        'An empty value': 'Порожнє значення',
        'true': 'істина (true)',
        'false': 'хиба (false)',
        'The boolean true': 'Логічне значення true',
        'The boolean false': 'Логічне значення false',

        /* ---------- Convert tab ---------- */
        'This document': 'Цей документ',
        'Indentation': 'Відступи',
        '2 spaces': '2 пробіли',
        '4 spaces': '4 пробіли',
        'Tabs': 'Табуляція',

        'Convert to': 'Перетворити на',
        'JSON text': 'Текст JSON',
        'The file has several documents - they become one JSON array.':
            'У файлі кілька документів - вони стануть одним масивом JSON.',
        'CSV (an array of objects)': 'CSV (масив об’єктів)',
        'XML text': 'Текст XML',
        'The tree as plain text': 'Дерево звичайним текстом',
        'Result': 'Результат',
        'Download': 'Завантажити',
        'Each object is a row, its keys are the columns. Texts that look like numbers are in quotes.':
            'Кожен об’єкт - рядок, його ключі - стовпці. Тексти, схожі на числа, взято в лапки.',
        'The data is inside <root>; the items of an array are <item> elements.':
            'Дані містяться всередині <root>; елементи масиву - це елементи <item>.',
        'Opens the result as a new document in the JSON Editor (in a new tab)':
            'Відкриває результат як новий документ у редакторі JSON (у новій вкладці)',
        'Open in the JSON Editor': 'Відкрити в редакторі JSON',

        /* ---------- Schema tab ---------- */
        'Check this document against a JSON Schema that is one of your documents (open or paste it as a new document first). The editor never downloads a schema.':
            'Перевірити цей документ за JSON Schema, яка є одним із ваших документів (спершу відкрийте або вставте її як новий документ). Редактор ніколи не завантажує схему з мережі.',
        'No schema': 'Без схеми',
        'The chosen schema document is not there any more.': 'Вибраного документа зі схемою більше немає.',
        'Checked again once the syntax error is fixed.': 'Буде перевірено знову, щойно синтаксичну помилку буде виправлено.',
        'The data fits the schema.': 'Дані відповідають схемі.',
        'place does not fit the schema - see above the code.': 'місце не відповідає схемі - див. над кодом.',
        'places do not fit the schema - see above the code.': 'місць не відповідають схемі - див. над кодом.',
        'The document names the schema': 'Документ вказує схему',
        '- it is not loaded from there.': '- її звідти не завантажують.',
        'Open the schema': 'Відкрити схему',
        'A new document with a schema that this data fits': 'Новий документ зі схемою, якій відповідають ці дані',
        'Make a schema from this data': 'Створити схему з цих даних',

        /* ---------- Export ---------- */
        'Close': 'Закрити',
        'File name': 'Ім’я файлу',
        'TOML file as it is (.toml)': 'Файл TOML як є (.toml)',
        'JSON file (.json)': 'Файл JSON (.json)',
        'CSV table (.csv)': 'Таблиця CSV (.csv)',
        'The tree as plain text (.txt)': 'Дерево звичайним текстом (.txt)',
        'Download every format at once': 'Завантажити всі формати одразу',
        'All formats (ZIP)': 'Усі формати (ZIP)',

        /* ---------- My documents ---------- */
        'Search by name': 'Пошук за назвою',
        'Search your documents': 'Пошук у ваших документах',
        'Open a file from your computer as a new document': 'Відкрити файл з комп’ютера як новий документ',
        'New document': 'Новий документ',
        'Click a document to open it. They are stored only in this browser - nothing is uploaded. Clearing the browser\'s site data removes them, so download the ones you want to keep.':
            'Клацніть документ, щоб відкрити його. Документи зберігаються лише в цьому браузері - нічого не вивантажується на сервер. Очищення даних сайту в браузері видалить їх, тому завантажте ті, які хочете зберегти.',
        'Download every document as a .toml file in one ZIP': 'Завантажити всі документи як файли .toml одним ZIP',
        'Download all (ZIP)': 'Завантажити все (ZIP)',
        'Rename': 'Перейменувати',
        'Download as .toml': 'Завантажити як .toml',
        'Delete': 'Видалити',
        'New name': 'Нове ім’я',
        'This document is open': 'Цей документ відкрито',
        'Click to open this document': 'Клацніть, щоб відкрити цей документ',
        'No documents yet.': 'Документів поки немає.',

        /* ---------- AI Assistant ---------- */
        'Any AI can work with you - ChatGPT, Claude, Gemini, Copilot.':
            'З вами може працювати будь-який ШІ - ChatGPT, Claude, Gemini, Copilot.',
        'Connected AI': 'Під’єднаний ШІ',
        'Connected to': 'Під’єднано до',
        'the AI sends its result there, and it opens here.': 'ШІ надсилає туди свій результат, і він відкривається тут.',
        'What': 'Що',
        'tells the AI': 'повідомляє ШІ',
        'The AI should': 'ШІ має',
        'Change “': 'Змінити «',
        '”': '»',
        'Make a new document': 'Створити новий документ',
        'The AI\'s answer (or press Ctrl+V anywhere):': 'Відповідь ШІ (або натисніть Ctrl+V будь-де):',
        'The document travels in the link after the “#”, which no server sees. What you paste into your AI is handled by its provider.':
            'Документ передається в посиланні після «#», якого не бачить жоден сервер. Те, що ви вставляєте у свій ШІ, обробляє його провайдер.',
        'The prompt - copy it with Ctrl+C': 'Промпт - скопіюйте його через Ctrl+C',
        'Copy prompt': 'Копіювати промпт',
        'Paste it into your AI and say what it should change.': 'Вставте його у свій ШІ та скажіть, що треба змінити.',
        'The AI answers with a link: click it, or paste the whole answer below.':
            'ШІ відповідає посиланням: клацніть його або вставте всю відповідь нижче.',
        'takes it back.': 'поверне все назад.',
        'The AI answers with a link:': 'ШІ відповідає посиланням:',
        'paste its whole answer below': 'вставте всю його відповідь нижче',
        '(a clicked link opens a separate editor).': '(клацнуте посилання відкриває окремий редактор).',
        '(no key yet)': '(ключа поки немає)',
        '(key valid while the editor is open)': '(ключ дійсний, поки редактор відкрито)',
        'The link could not be read': 'Не вдалося прочитати посилання',
        'The document in this link is incomplete or damaged. If the AI\'s link was split over several lines (as in a terminal), copy the whole answer and paste it into the editor with Ctrl+V - the editor joins the lines.':
            'Документ у цьому посиланні неповний або пошкоджений. Якщо посилання ШІ розбите на кілька рядків (як у терміналі), скопіюйте всю відповідь і вставте її в редактор через Ctrl+V - редактор з’єднає рядки.',
        'Loading…': 'Завантаження…',
        'Taken over by your editor': 'Передано у ваш редактор',
        'The document is now in the TOML Editor tab you already had open. Switch to that tab, or open it here.':
            'Документ тепер у вкладці редактора TOML, яку ви вже мали відкритою. Перейдіть до тієї вкладки або відкрийте його тут.',
        'Copying is not allowed here - it is selected below: press Ctrl+C (⌘C)':
            'Копіювання тут заборонене - текст виділено нижче: натисніть Ctrl+C (⌘C)',
        'Prompt copied - paste it into your AI and say what it should write':
            'Промпт скопійовано - вставте його у свій ШІ та скажіть, що треба написати',
        'This link is incomplete or damaged - please ask the AI to send it again':
            'Посилання неповне або пошкоджене - попросіть ШІ надіслати його ще раз',

        /* ---------- Save to your server ---------- */
        'Save to your server': 'Збереження на ваш сервер',
        'Webhook address': 'Адреса вебхука',
        'https://example.com/api/toml': 'https://example.com/api/toml',
        '(optional, sent as "Authorization: Bearer …"; kept until this tab is closed)': '(необов’язково, надсилається як «Authorization: Bearer …»; зберігається, доки відкрита ця вкладка)',
        'Send automatically a few seconds after each change (otherwise only when you click':
            'Надсилати автоматично через кілька секунд після кожної зміни (інакше лише коли ви натискаєте',
        'or press Ctrl+S)': 'або Ctrl+S)',
        'Only for “': 'Лише для «',
        '” (other documents use the general address)': '» (інші документи використовують загальну адресу)',
        'What your server receives': 'Що отримує ваш сервер',
        'A POST request with JSON (your server must allow CORS from https://toml.giit.ch); content is the document as a string:':
            'POST-запит із JSON (ваш сервер має дозволяти CORS з https://toml.giit.ch); content - це документ у вигляді рядка:',
        'Embed the editor in your website': 'Вбудувати редактор у ваш сайт',
        'Send now': 'Надіслати зараз',
        'Save setting': 'Зберегти налаштування',

        /* ---------- Help ---------- */
        'How it works': 'Як це працює',
        'Keyboard shortcuts': 'Поєднання клавіш',
        'In the tree: go up and down, fold and unfold': 'У дереві: угору й униз, згорнути й розгорнути',
        'In the tree: remove the entry': 'У дереві: видалити запис',
        'In the tree: move the entry up / down': 'У дереві: перемістити запис угору / вниз',
        'Search keys and values in the tree': 'Пошук ключів і значень у дереві',
        'Format the document': 'Відформатувати документ',
        'Indent / outdent in the code (with spaces)': 'Збільшити / зменшити відступ у коді (пробілами)',
        'Undo / redo': 'Скасувати / повторити',
        'Save (download, or to your server) / export': 'Зберегти (завантажити або на ваш сервер) / експорт',
        'Alt': 'Alt',
        'Problems (wrong indentation, a tab, a duplicate key, an alias without its anchor, what does not fit the schema) are listed above the code with line and column - click one to go there.':
            'Проблеми (неправильний відступ, табуляція, повторюваний ключ, аліас без якоря, невідповідність схемі) перелічено над кодом із рядком і стовпцем - клацніть проблему, щоб перейти до неї.',
        'In the tree: change the value (F2: the key)': 'У дереві: змінити значення (F2: ключ)',

        /* ---------- JSON Lines ---------- */
        'JSON Lines': 'JSON Lines',
        'JSON Lines needs an array - each entry becomes one line':
            'Для JSON Lines потрібен масив - кожен запис стає одним рядком',
        'Open a YAML file from your computer (JSON, JSON Lines, CSV and XML files are converted; you can also drag a file into the window)':
            'Відкрити файл YAML з комп’ютера (файли JSON, JSON Lines, CSV і XML перетворюються; файл можна й перетягнути у вікно)',

        /* ---------- Messages ---------- */
        'The browser storage is full - download and delete documents under "My documents"':
            'Сховище браузера заповнене - завантажте й видаліть документи в «Мої документи»',
        'The browser storage is full - delete or download documents under "My documents" first':
            'Сховище браузера заповнене - спершу видаліть або завантажте документи в «Мої документи»',
        'The browser storage is full - delete or download some documents first':
            'Сховище браузера заповнене - спершу видаліть або завантажте кілька документів',
        'The browser storage is full': 'Сховище браузера заповнене',
        'Nothing to undo': 'Нічого скасовувати',
        'Nothing to redo': 'Нічого повторювати',
        'The code has a syntax error - fix it first (see above the code), then edit in the tree':
            'У коді синтаксична помилка - спершу виправте її (див. над кодом), потім редагуйте в дереві',
        'The code has a syntax error - fix it first (see above the code)':
            'У коді синтаксична помилка - спершу виправте її (див. над кодом)',
        'The document has a syntax error - fix it first': 'У документі синтаксична помилка - спершу виправте її',
        'The document has no data yet': 'У документі поки немає даних',
        'The document has no data to add to': 'У документі немає даних, до яких можна додати',
        'Only an object can be added to the root object': 'До кореневого об’єкта можна додати лише об’єкт',
        'The root is neither an object nor an array': 'Корінь не є ні об’єктом, ні масивом',
        'Choose a value in the tree first': 'Спершу виберіть значення в дереві',
        'The root is a single value - change its type to object or array first':
            'Корінь - одиничне значення; спершу змініть його тип на об’єкт або масив',
        'The root cannot be removed - "Start this document over" in the New menu empties it':
            'Корінь не можна видалити - «Почати цей документ заново» в меню «Новий» очищає його',
        'The root has no place to move to': 'Кореню нікуди переміщатися',
        'This entry is the first already': 'Цей запис уже перший',
        'This entry is the last already': 'Цей запис уже останній',
        'Entries of an array have no key': 'Записи масиву не мають ключа',
        'A boolean is true or false - choose another type above the tree to change the type':
            'Логічне значення - це true або false; щоб змінити тип, виберіть інший над деревом',
        'null has no value - choose another type above the tree to change the type':
            'null не має значення - щоб змінити тип, виберіть інший над деревом',
        'This value is changed in the code': 'Це значення змінюється в коді',
        'Keys sorted': 'Ключі відсортовано',
        'Minified': 'Стиснуто',
        'Formatted': 'Відформатовано',
        'The keys are sorted already': 'Ключі вже відсортовано',
        'The document is minified already': 'Документ уже стиснуто',
        'The document is formatted already': 'Документ уже відформатовано',
        'This document is empty already': 'Цей документ уже порожній',
        'All data is removed. "Undo" brings it back as long as the page is open.':
            'Усі дані видалено. «Скасувати» поверне їх, поки сторінка відкрита.',
        'Start over': 'Почати заново',
        'The file is larger than 8 MB': 'Файл більший за 8 МБ',
        'Downloaded': 'Завантажено',
        'Copied to the clipboard': 'Скопійовано в буфер обміну',
        'Code copied': 'Код скопійовано',
        '.toml downloaded': '.toml завантажено',
        'Add': 'Додати',
        'Replace': 'Замінити',
        'Open as a new document': 'Відкрити як новий документ',
        'The document is removed from this browser for good. Download it first if you want to keep a copy.':
            'Документ буде остаточно видалено з цього браузера. Якщо хочете зберегти копію, спершу завантажте його.',
        'The YAML package is not loaded yet': 'Пакет YAML ще не завантажено',
        'CSV needs an array of objects (a list of rows) - this data is not an array':
            'Для CSV потрібен масив об’єктів (список рядків) - ці дані не масив',
        'CSV needs an array of objects - some entries of this array are not objects':
            'Для CSV потрібен масив об’єктів - деякі записи цього масиву не об’єкти',
        'A quote in the CSV is never closed': 'Лапки в CSV не закрито',

        /* ---------- Problems in the code ---------- */
        'A tab is used for indentation - YAML only allows spaces there':
            'Для відступу використано табуляцію - YAML допускає там лише пробіли',
        'The indentation does not fit here - entries of one level start in the same column':
            'Відступ тут не підходить - записи одного рівня починаються в тому самому стовпці',
        'A mapping cannot start on the same line as its key - put it on the next line, indented':
            'Відображення не може починатися в тому самому рядку, що й його ключ, - перенесіть його на наступний рядок із відступом',
        'A key must be on one line - did a ":" or a quote go missing?':
            'Ключ має бути в одному рядку - можливо, пропущено «:» або лапку?',
        'A closing character is missing (a quote, ] or })': 'Бракує закривального символу (лапки, ] або })',
        'A value can only have one anchor': 'Значення може мати лише один якір',
        'A value can only have one tag': 'Значення може мати лише один тег',
        'Several documents need --- between them': 'Між кількома документами потрібен ---',
        'A plain value cannot start with this character - put the value in quotes':
            'Просте значення не може починатися з цього символу - візьміть значення в лапки',
        'The value does not fit its tag': 'Значення не відповідає своєму тегу',
        'This alias is not valid': 'Цей аліас неприпустимий',
        'Unexpected text here - check the indentation, a missing ":" or "-", or quotes':
            'Неочікуваний текст - перевірте відступ, пропущені «:» або «-» чи лапки',
        'An alias cannot have an anchor or a tag': 'Аліас не може мати якоря або тегу',
        'The document is empty': 'Документ порожній',
        'The data is nested too deeply': 'Дані вкладено надто глибоко',
        /* Words that German keeps from the English, but Ukrainian does not */
        'Code': 'Код',
        'Export': 'Експорт',
        'Link': 'Посилання',
        'Token': 'Токен',
        'Name': 'Ім’я',
        /* ---------- TOML ---------- */
        "A Python package with its dependencies": "Пакет Python із залежностями",
        "A Rust package with its dependencies": "Пакет Rust із залежностями",
        "Hugo site": "Сайт на Hugo",
        "The settings and the menu of a website": "Налаштування й меню сайту",
        "Build, redirects and headers": "Збирання, переспрямування й заголовки",
        "An array of tables - converts to CSV": "Масив таблиць - перетворюється на CSV",
        "Open a TOML file from your computer (JSON, JSON Lines, YAML, CSV and XML files are converted; you can also drag a file into the window)": "Відкрити файл TOML з комп’ютера (файли JSON, JSON Lines, YAML, CSV і XML перетворюються; файл можна також перетягнути у вікно)",
        "JSON, YAML, CSV and more (Ctrl+E)": "JSON, YAML, CSV та інше (Ctrl+E)",
        "One layout everywhere; comments stay (Ctrl+Shift+F)": "Скрізь однакове оформлення; коментарі залишаються (Ctrl+Shift+F)",
        "Add an entry: into the selected table or array, otherwise after the selected entry": "Додати запис: у вибрану таблицю чи масив, інакше після вибраного запису",
        "date / time": "дата / час",
        "table": "таблиця",
        "YAML file (.yaml)": "Файл YAML (.yaml)",
        "Indent / outdent in the code": "Збільшити / зменшити відступ у коді",
        "key = value": "ключ = значення",
        "Table [name]": "Таблиця [ім’я]",
        "A table with one key": "Таблиця з одним ключем",
        "Array of tables [[name]]": "Масив таблиць [[ім’я]]",
        "Two tables of the same array": "Дві таблиці одного масиву",
        "Inline table { }": "Вбудована таблиця { }",
        "A small table on one line": "Невелика таблиця в один рядок",
        "Array": "Масив",
        "A key with an array": "Ключ із масивом",
        "Dotted key": "Ключ із крапками",
        "A key inside a table, written as table.key": "Ключ усередині таблиці, записаний як таблиця.ключ",
        "Text over several lines": "Текст у кілька рядків",
        "A string in three quotes, kept with its line breaks": "Рядок у потрійних лапках, з його переносами рядків",
        "Literal text (' ')": "Буквальний текст (' ')",
        "A string without escapes, e.g. a Windows path": "Рядок без екранування, наприклад шлях Windows",
        "Date and time": "Дата й час",
        "The date and time (UTC)": "Дата й час (UTC)",
        "Date": "Дата",
        "Table [ ]": "Таблиця [ ]",
        "A new empty table": "Нова порожня таблиця",
        "An array of tables, written as [[…]] sections.": "Масив таблиць, записаний розділами [[…]].",
        "An inline table, written as { … } on one line.": "Вбудована таблиця, записана як { … } в один рядок.",
        "One layout everywhere: key = value, no indentation, an empty line before each table; comments stay": "Скрізь однакове оформлення: ключ = значення, без відступів, порожній рядок перед кожною таблицею; коментарі залишаються",
        "Indentation of JSON and YAML": "Відступ JSON і YAML",
        "YAML text": "Текст YAML",
        "The table is one line.": "Таблиця - один рядок.",
        "Dates and times become text.": "Дати й час стають текстом.",
        "Problems (a key or a table defined twice, a value without quotes, a number or date that is not valid, what does not fit the schema) are listed above the code with line and column - click one to go there.": "Проблеми (ключ або таблиця, визначені двічі, значення без лапок, неправильне число чи дата, невідповідність схемі) перелічено над кодом із рядком і стовпцем - клацніть проблему, щоб перейти до неї.",
        "TOML has no empty value (null) - choose text, a number, true / false, a date, a table or an array": "У TOML немає порожнього значення (null) - виберіть текст, число, true / false, дату, таблицю або масив",
        "This entry is written in several places of the code - move it there": "Цей запис написано в кількох місцях коду - перемістіть його там",
        "In TOML the keys with a value stand above the tables - this entry cannot move past a table": "У TOML ключі зі значенням стоять над таблицями - цей запис не можна перемістити за таблицю",
        "Every entry of an array of tables [[…]] is a table - change it to an array [ ] in the code first": "Кожен запис масиву таблиць [[…]] - таблиця; спершу перетворіть його в коді на масив [ ]",
        "This key is written as a dotted key inside { } - change it in the code": "Цей ключ записано як ключ із крапками всередині { } - змініть його в коді",
        "This key is written as a dotted key inside { } - copy it in the code": "Цей ключ записано як ключ із крапками всередині { } - скопіюйте його в коді",
        "This key is written as a dotted key inside { } - remove it in the code": "Цей ключ записано як ключ із крапками всередині { } - видаліть його в коді",
        "A dotted key inside { } - move it in the code": "Ключ із крапками всередині { } - перемістіть його в коді",
        "This table is written inside { } - add the key there in the code": "Цю таблицю записано всередині { } - додайте ключ туди в коді",
        "A TOML document is a table - its root cannot be another type": "Документ TOML - це таблиця; його корінь не може мати інший тип",
        "Only a table (an object) can be added to a TOML document": "До документа TOML можна додати лише таблицю (об’єкт)",
        "The code has a syntax error - fix it first": "У коді синтаксична помилка - спершу виправте її",
        "A comma after the last entry of an inline table is not allowed": "Кома після останнього запису вбудованої таблиці не дозволена",
        "A control character in a string must be written as an escape": "Керівний символ у рядку треба записати як екранувальну послідовність",
        "A control character in a string must be written as an escape, e.g. \\n or \\u0001": "Керівний символ у рядку треба записати як екранувальну послідовність, наприклад \\n або \\u0001",
        "A control character is not allowed in a comment": "Керівний символ не дозволений у коментарі",
        "A control character is not allowed in a literal string": "Керівний символ не дозволений у буквальному рядку",
        "A \"]]\" is missing after the name of the array of tables": "Після імені масиву таблиць бракує «]]»",
        "A \"]\" is missing after the table name": "Після імені таблиці бракує «]»",
        "A key cannot be a multi-line string": "Ключ не може бути багаторядковим рядком",
        "A key is missing here": "Тут бракує ключа",
        "A line break needs \\n (a carriage return alone is not allowed)": "Перенос рядка записується як \\n (саме лише повернення каретки не дозволене)",
        "An _ in a number must stand between two digits": "Знак _ у числі має стояти між двома цифрами",
        "An inline table { } must stay on one line in TOML 1.0 - use a [table] for more lines": "Вбудована таблиця { } у TOML 1.0 має лишатися в одному рядку - для кількох рядків використовуйте [таблицю]",
        "A number cannot start with 0 - write it without the leading 0": "Число не може починатися з 0 - запишіть його без початкового 0",
        "A point or an exponent needs digits after it": "Після крапки чи показника степеня потрібні цифри",
        "A table header has no value - write [name] alone on its line": "Заголовок таблиці не має значення - пишіть [ім’я] окремо в рядку",
        "A value is missing after =": "Після = бракує значення",
        "One comma too many - a value is missing here": "Зайва кома - тут бракує значення",
        "This integer is too large for TOML (more than 64 bits)": "Це ціле число завелике для TOML (понад 64 біти)",
        "This [ is never closed - a ] is missing": "Ця [ не закрита - бракує ]",
        "This { is never closed on its line - a } is missing": "Ця { не закрита у своєму рядку - бракує }",
        "This number is not written correctly": "Це число записано неправильно",
        "This number is not written correctly - e.g. 0xFF, 0o17, 0b101 (an _ only between digits)": "Це число записано неправильно - наприклад 0xFF, 0o17, 0b101 (_ лише між цифрами)",
        "This string is never closed - a \" is missing at the end of the line": "Цей рядок не закрито - у кінці рядка бракує \"",
        "This string is never closed - a ' is missing at the end of the line": "Цей рядок не закрито - у кінці рядка бракує '",
        "This date does not exist": "Такої дати не існує",
        "This time offset does not exist": "Такого зсуву часу не існує",
        "A time is expected after the T (HH:MM:SS)": "Після T очікується час (HH:MM:SS)",
        "A time needs seconds in TOML 1.0 (HH:MM:SS)": "У TOML 1.0 час має містити секунди (HH:MM:SS)",
        "This time does not exist": "Такого часу не існує",
        "This integer is larger than a browser can hold exactly - in a conversion its last digits change": "Це ціле число більше, ніж браузер може точно зберегти - під час перетворення його останні цифри змінюються",
        "Extra text after the value - one key = value or [table] per line": "Зайвий текст після значення - одна пара ключ = значення або одна [таблиця] на рядок",
        "Extra text after the table header - one key = value or [table] per line": "Зайвий текст після заголовка таблиці - одна пара ключ = значення або одна [таблиця] на рядок",
        "TOML has no null: empty values (null) are left out": "У TOML немає null: порожні значення (null) пропускаються",
        "A TOML document is a table: the data is written under the key \"value\"": "Документ TOML - це таблиця: дані записуються під ключем «value»",
        /* ---------- Template placeholders (?template=) ---------- */
        'A template stays as written - Format and conversions work on filled data': 'Шаблон залишається без змін - форматування та перетворення працюють із заповненими даними',
        'This part holds a placeholder - change it in the code': 'Ця частина містить заповнювач - змініть її в коді',
        'placeholder': 'заповнювач',
    },
    html: {
        '<b>Export</b> also has <b>Open in another editor</b>: it converts the document and opens it as a new document there. Anything the other format cannot hold is listed first.':
            'У <b>Експорті</b> є й <b>Відкрити в іншому редакторі</b>: документ перетворюється й відкривається там як новий. Те, що інший формат не може вмістити, показується заздалегідь.',
        /* AI Assistant */
        'Click <b>Copy prompt</b>.': 'Натисніть <b>Копіювати промпт</b>.',
        'The AI answers with a link: click it, or paste the whole answer below. <b>Undo</b> takes it back.':
            'ШІ відповідає посиланням: клацніть його або вставте всю відповідь нижче. <b>Скасувати</b> поверне все назад.',
        'The AI answers with a link: <b>paste its whole answer below</b> (a clicked link opens a separate editor). <b>Undo</b> takes it back.':
            'ШІ відповідає посиланням: <b>вставте всю його відповідь нижче</b> (клацнуте посилання відкриває окремий редактор). <b>Скасувати</b> поверне все назад.',

        /* Save to your server */
        'The editor can send each saved version to your own server (a <b>webhook</b>), so your work is kept where you want it. Nothing is sent until you enter an address here.':
            'Редактор може надсилати кожну збережену версію на ваш власний сервер (<b>вебхук</b>), щоб ваша робота зберігалася там, де ви хочете. Нічого не надсилається, доки ви не введете тут адресу.',
        'Also possible: <code>?src=&lt;URL of a .toml file&gt;</code> opens a file, <code>&amp;webhook=&lt;URL&gt;</code> saves this document there. The editor can also open in a window of its own (<code>?embed=window</code>), and your page can hand it its own AI prompt and a session key so the AI sends its result to your server (<code>tomleditor:ai</code>, <code>tomleditor:key-request</code>) - see "Use the editor on your own website" below the editor. Details are in <a href="/llms.txt">llms.txt</a>.':
            'Також можна: <code>?src=&lt;URL of a .toml file&gt;</code> відкриває файл, <code>&amp;webhook=&lt;URL&gt;</code> зберігає туди цей документ. Редактор може відкриватися й в окремому вікні (<code>?embed=window</code>), а ваша сторінка може передати йому власний промпт для ШІ та ключ сеансу, щоб ШІ надсилав результат на ваш сервер (<code>tomleditor:ai</code>, <code>tomleditor:key-request</code>) - див. «Редактор на вашому сайті» під редактором. Подробиці - у <a href="/llms.txt">llms.txt</a>.',
        'Also possible: <code>?src=&lt;URL of a .toml file&gt;</code> opens a file, <code>&amp;webhook=&lt;URL&gt;</code> saves this document there. The editor can also open in a window of its own (<code>?embed=window</code>), and your page can hand it its own AI prompt and a session key so the AI sends its result to your server (<code>tomleditor:ai</code>, <code>tomleditor:key-request</code>) - see "Use the editor on your own website" below the editor. Details are in <a href="/llms.txt">llms.txt</a>.':
            'Також можна: <code>?src=&lt;URL of a .toml file&gt;</code> відкриває файл, <code>&amp;webhook=&lt;URL&gt;</code> зберігає туди цей документ. Редактор може відкриватися й в окремому вікні (<code>?embed=window</code>), а ваша сторінка може передати йому власний промпт для ШІ та ключ сеансу, щоб ШІ надсилав результат на ваш сервер (<code>tomleditor:ai</code>, <code>tomleditor:key-request</code>) - див. «Редактор на вашому сайті» під редактором. Подробиці - у <a href="/llms.txt">llms.txt</a>.',

        /* Help */
        '<b>Write</b> YAML on the left - or start with <b>New</b> and one of the templates. The tree in the middle shows the data as you type: mappings and lists fold, every value shows its type, <code>{3}</code> and <code>[5]</code> count the entries, every document after <code>---</code> has its own tree.':
            '<b>Пишіть</b> YAML ліворуч - або почніть із <b>Новий</b> та одного із шаблонів. Дерево посередині показує дані просто під час набору: відображення й списки згортаються, кожне значення показує свій тип, <code>{3}</code> і <code>[5]</code> рахують записи, кожен документ після <code>---</code> має власне дерево.',
        '<b>Click a key or a value in the tree</b> to change it right there. <b>Enter</b> or a click elsewhere writes the change into the code at exactly that place - comments and formatting stay (one step for Undo), <b>Escape</b> cancels. The buttons above the tree add, duplicate, move and remove entries and change the type of a value.':
            '<b>Клацніть ключ або значення в дереві</b>, щоб змінити його просто там. <b>Enter</b> або клацання деінде записує зміну в код саме в цьому місці - коментарі й форматування зберігаються (один крок для «Скасувати»), <b>Escape</b> скасовує. Кнопки над деревом додають, дублюють, переміщують і видаляють записи та змінюють тип значення.',
        'A click in the tree puts the code\'s cursor on that value; the cursor in the code marks its value in the tree. The path of the selected value (<code>$.items[3].name</code>) is below the tree. Anchors (<code>&amp;name</code>) and aliases (<code>*name</code>) are marked.':
            'Клацання в дереві ставить курсор коду на це значення; курсор у коді позначає його значення в дереві. Шлях вибраного значення (<code>$.items[3].name</code>) показано під деревом. Якорі (<code>&amp;name</code>) і аліаси (<code>*name</code>) позначено.',
        '<b>Value</b> on the right shows the selected key and value; <b>Insert</b> adds entries and pieces of code; <b>Convert</b> formats the document or converts it to JSON, CSV or XML; <b>Schema</b> checks it against a JSON Schema from your documents.':
            '<b>Значення</b> праворуч показує вибраний ключ і значення; <b>Вставка</b> додає записи й фрагменти коду; <b>Конвертер</b> форматує документ або перетворює його на JSON, CSV чи XML; <b>Схема</b> перевіряє його за JSON Schema з ваших документів.',
        '<b>My documents</b> (the folder button at the top left) lists every document kept in this browser. <b>Export</b> saves it as YAML, JSON, CSV or text.':
            '<b>Мої документи</b> (кнопка з текою вгорі ліворуч) показують усі документи, що зберігаються в цьому браузері. <b>Експорт</b> зберігає документ як YAML, JSON, CSV або текст.',
        'Comment lines in or out (<code>#</code>)': 'Закоментувати рядки або прибрати коментар (<code>#</code>)',
        'Enter after <code>key:</code> indents the next line, Enter in a list starts the next item with <code>- </code>. Quotes and brackets close by themselves around a selection.':
            'Enter після <code>key:</code> робить відступ наступного рядка, Enter у списку починає наступний пункт із <code>- </code>. Лапки й дужки самі закриваються навколо виділення.',
        /* TOML */
        "<b>Write</b> TOML on the left - or start with <b>New</b> and one of the templates. The tree in the middle shows the data as you type: tables and arrays fold, every value shows its type, <code>{3}</code> and <code>[5]</code> count the entries, and a table written in several places is one entry.":
            "<b>Пишіть</b> TOML ліворуч - або почніть із <b>Новий</b> та одного із шаблонів. Дерево посередині показує дані під час введення: таблиці й масиви згортаються, кожне значення показує свій тип, <code>{3}</code> і <code>[5]</code> рахують записи, а таблиця, записана в кількох місцях, - один запис.",
        "A click in the tree puts the code's cursor on that value; the cursor in the code marks its value in the tree. The path of the selected value (<code>$.items[3].name</code>) is below the tree. Dates and times are marked with their kind.":
            "Клацання в дереві ставить курсор коду на це значення; курсор у коді позначає його значення в дереві. Шлях вибраного значення (<code>$.items[3].name</code>) розташований під деревом. Для дат і часу позначено їхній тип.",
        "<b>Value</b> on the right shows the selected key and value; <b>Insert</b> adds entries and pieces of code; <b>Convert</b> formats the document or converts it to JSON, YAML, CSV or XML; <b>Schema</b> checks it against a JSON Schema from your documents.":
            "<b>Значення</b> праворуч показує вибраний ключ і значення; <b>Вставка</b> додає записи й фрагменти коду; <b>Конвертер</b> форматує документ або перетворює його на JSON, YAML, CSV чи XML; <b>Схема</b> перевіряє його за JSON Schema з ваших документів.",
        "<b>My documents</b> (the folder button at the top left) lists every document kept in this browser. <b>Export</b> saves it as TOML, JSON, YAML, CSV or text.":
            "<b>Мої документи</b> (кнопка з текою ліворуч угорі) показує всі документи, що зберігаються в цьому браузері. <b>Експорт</b> зберігає його як TOML, JSON, YAML, CSV або текст.",
        "Enter keeps the indentation of the line, and after <code>[</code> or <code>{</code> it indents one step. Quotes and brackets close by themselves around a selection.":
            "Enter зберігає відступ рядка, а після <code>[</code> чи <code>{</code> додає один рівень. Лапки й дужки самі закриваються навколо виділення.",
    },
    patterns: [
        /* ---------- Problems at their exact place ---------- */
        ["^The key \"(.*)\" is defined twice - the first one is on line (\\d+)$", "Ключ «$1» визначено двічі - перший у рядку $2"],
        ["^The table \\[(.+)\\] is defined twice - the first one is on line (\\d+)$", "Таблицю [$1] визначено двічі - перша у рядку $2"],
        ['^Unknown escape (\\\\.?) in a string - write \\\\\\\\ for a backslash$', 'Невідома екранувальна послідовність $1 у рядку - пишіть \\\\ для зворотної косої риски'],
        ['^This (.) is never closed - a (.) is missing$', 'Цю $1 не закрито - бракує $2'],
        ['^This string is never closed - a (.) is missing$', 'Цей рядок не закрито - бракує $1'],
        /* ---------- Status lines ---------- */
        ['^(\\d+) (?:line|lines) · ([\\d.]+ K?B)$', (m, l, s) => `${l} ${getPlural(l, 'рядок', 'рядки', 'рядків')} · ${formatSize(s)}`],
        ['^([\\d,]+) bytes$', (m, b) => formatSize(m)],
        ['^\\d{1,3}(?:,\\d{3})+$', m => formatThousands(m)],
        ['^Show (\\d+) more of (\\d+)$', 'Показати ще $1 з $2'],
        ['^Document (\\d+)$', 'Документ $1'],

        ['^Line (\\d+)$', 'Рядок $1'],
        ['^Line (\\d+) is not valid JSON$', 'Рядок $1 - некоректний JSON'],
        ['^Line (\\d+) has a syntax error - fix it first \\(see above the code\\)$', 'У рядку $1 синтаксична помилка - спершу виправте її (див. над кодом)'],
        ['^Not every line has the same keys - line (\\d+) differs from line (\\d+)$', 'Не в кожному рядку однакові ключі - рядок $1 відрізняється від рядка $2'],
        ['^New document "(.+)"$', 'Новий документ «$1»'],
        /* Problems above the code */
        ['^(\\d+) (?:error|errors)$', (m, k) => `${k} ${getPlural(k, 'помилка', 'помилки', 'помилок')}`],
        ['^· (\\d+) (?:schema problem|schema problems)$', (m, k) => `· ${k} ${getPlural(k, 'проблема схеми', 'проблеми схеми', 'проблем схеми')}`],
        ['^(\\d+) (?:schema problem|schema problems)$', (m, k) => `${k} ${getPlural(k, 'проблема схеми', 'проблеми схеми', 'проблем схеми')}`],
        ['^(\\d+) (?:schema problem|schema problems) · (\\d+) (?:note|notes)$', (m, k, j) => `${k} ${getPlural(k, 'проблема схеми', 'проблеми схеми', 'проблем схеми')} · ${j} ${getPlural(j, 'зауваження', 'зауваження', 'зауважень')}`],
        ['^· (\\d+) (?:note|notes)$', (m, k) => `· ${k} ${getPlural(k, 'зауваження', 'зауваження', 'зауважень')}`],
        ['^· (\\d+) (?:schema problem|schema problems) · (\\d+) (?:note|notes)$', (m, k, j) => `· ${k} ${getPlural(k, 'проблема схеми', 'проблеми схеми', 'проблем схеми')} · ${j} ${getPlural(j, 'зауваження', 'зауваження', 'зауважень')}`],
        ['^(\\d+) (?:note|notes)$', (m, k) => `${k} ${getPlural(k, 'зауваження', 'зауваження', 'зауважень')}`],
        ['^The key "(.*)" is twice in this mapping - most programs keep only the last one$', 'Ключ «$1» трапляється в цьому відображенні двічі - більшість програм зберігають лише останній'],
        ['^The alias \\*(.+) has no anchor &(.+) before it$', 'Аліас *$1 не має якоря &$2 перед собою'],
        ['^The YAML parser stopped: (.*)$', 'Парсер YAML зупинився: $1'],
        ['^YAML: (.*)$', 'YAML: $1'],
        ['^The schema "(.+)" has a syntax error in line (\\d+) - it is not used$', 'У схемі «$1» синтаксична помилка в рядку $2 - її не використано'],

        /* Schema problems */
        ['^Schema: the type must be (.+) \\(it is (\\w+)\\)$', (m, w, is) => `Схема: тип має бути ${w.split(' or ').map(x => TYPE[x] || x).join(' або ')} (зараз ${TYPE[is] || is})`],
        ['^Schema: "(.*)" is missing \\(required\\)$', 'Схема: «$1» відсутній (required)'],
        ['^Schema: "(.*)" is not allowed here \\(additionalProperties\\)$', 'Схема: «$1» тут не допускається (additionalProperties)'],
        ['^Schema: must be one of (.*) \\(enum\\)$', 'Схема: має бути одним із $1 (enum)'],
        ['^Schema: must be (.*) \\(const\\)$', 'Схема: має бути $1 (const)'],
        ['^Schema: at least (\\d+) characters \\(minLength\\)$', (m, k) => `Схема: щонайменше ${k} ${getPlural(k, 'символ', 'символи', 'символів')} (minLength)`],
        ['^Schema: at most (\\d+) characters \\(maxLength\\)$', (m, k) => `Схема: щонайбільше ${k} ${getPlural(k, 'символ', 'символи', 'символів')} (maxLength)`],
        ['^The data is nested more than (\\d+) levels deep - the editor reads at most (\\d+)$', 'Дані вкладено глибше ніж на $1 рівнів - редактор читає щонайбільше $2'],
        ['^Schema: must match the pattern (.*) \\(pattern\\)$', 'Схема: має відповідати шаблону $1 (pattern)'],
        ['^Schema: the pattern (.*) is not checked on this long text - it repeats a repeated group, which can take very long \\(pattern\\)$', 'Схема: шаблон $1 не перевіряється на цьому довгому тексті - він повторює повторювану групу, що може тривати дуже довго (pattern)'],
        ['^Schema: not a valid (.*) \\(format\\)$', 'Схема: некоректний формат $1 (format)'],
        ['^Schema: must be at least (.*) \\(minimum\\)$', 'Схема: має бути не менше $1 (minimum)'],
        ['^Schema: must be at most (.*) \\(maximum\\)$', 'Схема: має бути не більше $1 (maximum)'],
        ['^Schema: must be greater than (.*) \\(exclusiveMinimum\\)$', 'Схема: має бути більше $1 (exclusiveMinimum)'],
        ['^Schema: must be less than (.*) \\(exclusiveMaximum\\)$', 'Схема: має бути менше $1 (exclusiveMaximum)'],
        ['^Schema: must be a multiple of (.*) \\(multipleOf\\)$', 'Схема: має бути кратним $1 (multipleOf)'],
        ['^Schema: at least (\\d+) keys \\(minProperties\\)$', (m, k) => `Схема: щонайменше ${k} ${getPlural(k, 'ключ', 'ключі', 'ключів')} (minProperties)`],
        ['^Schema: at most (\\d+) keys \\(maxProperties\\)$', (m, k) => `Схема: щонайбільше ${k} ${getPlural(k, 'ключ', 'ключі', 'ключів')} (maxProperties)`],
        ['^Schema: at least (\\d+) entries \\(minItems\\)$', (m, k) => `Схема: щонайменше ${k} ${getPlural(k, 'запис', 'записи', 'записів')} (minItems)`],
        ['^Schema: at most (\\d+) entries \\(maxItems\\)$', (m, k) => `Схема: щонайбільше ${k} ${getPlural(k, 'запис', 'записи', 'записів')} (maxItems)`],
        ['^Schema: the entries must be different \\(uniqueItems\\)$', 'Схема: записи мають бути різними (uniqueItems)'],
        ['^Schema: entry (\\d+) is not allowed here \\(items\\)$', 'Схема: запис $1 тут не допускається (items)'],
        ['^Schema: no entry matches "contains" \\(contains\\)$', 'Схема: жоден запис не відповідає «contains» (contains)'],
        ['^Schema: more than (\\d+) entries match "contains" \\(maxContains\\)$', 'Схема: понад $1 записів відповідають «contains» (maxContains)'],
        ['^Schema: matches none of the allowed forms \\((anyOf|oneOf)\\)$', 'Схема: не відповідає жодній із допустимих форм ($1)'],
        ['^Schema: matches (\\d+) of the forms, but only one is allowed \\(oneOf\\)$', 'Схема: кількість відповідних форм — $1, а допускається лише одна (oneOf)'],
        ['^Schema: must not match the "not" schema \\(not\\)$', 'Схема: не має відповідати схемі «not» (not)'],
        ['^Schema: "(.*)" needs "(.*)" as well \\(dependentRequired\\)$', 'Схема: «$1» потребує також «$2» (dependentRequired)'],
        ['^Schema: the key "(.*)" does not fit the schema of the key names \\(propertyNames\\)$', 'Схема: ключ «$1» не відповідає схемі імен ключів (propertyNames)'],
        ['^Schema: no value is allowed here$', 'Схема: тут не допускається жодне значення'],
        ['^Schema: the schema refers to another file \\((.*)\\) - only references inside the schema are followed$', 'Схема: схема посилається на інший файл ($1) - враховуються лише посилання всередині схеми'],

        /* ---------- Value tab and schema tab ---------- */
        ['^(?:(\\d+) (key|keys|entry|entries) · )?line (\\d+), column (\\d+) · (.+)$', (m, k, w, l, c, sz) => `${k ? `${k} ${w.startsWith('key') ? getPlural(k, 'ключ', 'ключі', 'ключів') : getPlural(k, 'запис', 'записи', 'записів')} · ` : ''}рядок ${l}, стовпець ${c} · ${formatSize(sz)}`],
        ['^The schema has a syntax error in line (\\d+) - open it and fix it first\\.$', 'У схемі синтаксична помилка в рядку $1 - відкрийте її та спершу виправте.'],

        /* ---------- AI Assistant ---------- */
        ['^Part (\\d+) of (\\d+) received$', 'Частину $1 з $2 отримано'],
        ['^Open the other (?:link|links) from the AI too \\(still missing: part (.+)\\)\\.$', 'Відкрийте й інші посилання від ШІ (ще бракує частини $1).'],
        ['^Part (\\d+) of (\\d+) received - paste the other (?:link|links) too \\(missing: (.+)\\)$', 'Частину $1 з $2 отримано - вставте й інші посилання (бракує: $3)'],
        ['^The AI sends the document to (.+) with a key that only works for this session\\. What you paste into your AI is handled by its provider\\.$', 'ШІ надсилає документ на $1 із ключем, який діє лише в цьому сеансі. Те, що ви вставляєте у свій ШІ, обробляє його провайдер.'],
        ['^The AI sends its result to (.+) by itself, and it opens here\\. If it answers with a link, paste its answer below\\.$', 'ШІ сам надсилає свій результат на $1, і він відкривається тут. Якщо ШІ відповідає посиланням, вставте його відповідь нижче.'],
        ['^No key from (.+) - the prompt asks the AI for a link instead$', 'Немає ключа від $1 - натомість промпт просить ШІ надіслати посилання'],
        ['^Prompt copied - the AI sends its result to (.+)$', 'Промпт скопійовано - ШІ надішле свій результат на $1'],

        /* ---------- Messages with names ---------- */
        ['^"(.+)" is not a number - choose another type above the tree to change the type$', '«$1» - не число; щоб змінити тип, виберіть інший над деревом'],
        ['^There is already a key "(.*)" here$', 'Тут уже є ключ «$1»'],
        ['^Path copied: (.*)$', 'Шлях скопійовано: $1'],
        ['^"(.+)" is open\\. My documents: open, rename, duplicate or delete your documents \\(Ctrl\\+O\\)$', '«$1» відкрито. Мої документи: відкривайте, перейменовуйте, дублюйте або видаляйте свої документи (Ctrl+O)'],
        ['^Start "(.+)" over\\?$', 'Почати «$1» заново?'],
        ['^Start "(.+)" over$', 'Почати «$1» заново'],
        ['^(\\d+) (?:document|documents) · (.+) in this browser$', (m, k, s) => `${k} ${getPlural(k, 'документ', 'документи', 'документів')} · ${formatSize(s)} у цьому браузері`],
        ['^No document named "(.*)"\\.$', 'Немає документа з назвою «$1».'],
        ['^Open now · (.+)$', (m, s) => `Відкрито зараз · ${formatSize(s)}`],
        ['^(just now|yesterday|\\d+ min ago|\\d+ h ago|[A-Z][a-z]{2} \\d{1,2}, \\d{4}) · (.+)$', (m, w, s) => `${formatTime(w)} · ${formatSize(s)}`],
        ['^(.+) \\(open now\\)$', '$1 (відкрито зараз)'],
        ['^ZIP with (\\d+) (?:document|documents) downloaded$', (m, k) => `ZIP із ${k} ${getPlural(k, 'документом', 'документами', 'документами')} завантажено`],
        ['^ZIP downloaded with (\\d+) files$', 'ZIP завантажено, файлів: $1'],
        ['^"(.+)" is empty now - "Undo" brings it back$', '«$1» тепер порожній - «Скасувати» поверне вміст'],
        ['^"(.+)" opened$', '«$1» відкрито'],
        ['^New document "(.+)" - your other documents are under "My documents"$', 'Новий документ «$1» - інші ваші документи в «Мої документи»'],
        ['^New document "(.+)" from the AI - your other documents are unchanged$', 'Новий документ «$1» від ШІ - інші ваші документи не змінилися'],
        ['^New document "(.+)" - "(.+)" is checked against it$', 'Новий документ «$1» - «$2» перевіряється за ним'],
        ['^"(.+)" is not a file the editor can open$', '«$1» - не файл, який редактор може відкрити'],
        ['^Opened "(.+)" - converted from (JSON Lines|\\w+)$', '«$1» відкрито - перетворено з $2'],
        ['^Opened "(.+)" - it is now in "My documents"$', '«$1» відкрито - тепер він у «Мої документи»'],
        ['^"(.+)" could not be opened: (.*)$', (m, f, why) => `«${f}» не вдалося відкрити: ${ZIP[why] || why}`],
        ['^(JSON|YAML|TOML) pasted from the clipboard - "Undo" brings the old data back$', '$1 вставлено з буфера обміну - «Скасувати» поверне старі дані'],
        ['^The addition is not valid (JSON|YAML|TOML) - it is open as a new document "(.+)"$', 'Доповнення - некоректний $1; його відкрито як новий документ «$2»'],
        ['^(.+) - the addition is open as a new document "(.+)"$', '$1 - доповнення відкрито як новий документ «$2»'],
        ['^Document received - (\\d+) (?:problem|problems) found, see above the code$', (m, k) => `Документ отримано - знайдено ${k} ${getPlural(k, 'проблему', 'проблеми', 'проблем')}, див. над кодом`],
        ['^"(.+)" changed by the AI - "Undo" takes it back$', '«$1» змінено ШІ - «Скасувати» поверне все назад'],
        ['^"(.+)" duplicated$', '«$1» продубльовано'],
        ['^Delete "(.+)"\\?$', 'Видалити «$1»?'],
        ['^"(.+)" deleted$', '«$1» видалено'],
        /* last: "Open <name>" on a card in My documents */
        ['^Open (.+)$', 'Відкрити $1'],
        /* TOML */
        ["^One line per entry of \"(.+)\"\\.$", (m, a) => `Один рядок на кожен запис «${a}».`],
        ["^\"(.*)\" is not a date or time \\(e\\.g\\. 2026-11-15, 2026-11-15T08:30:00Z, 08:30:00\\) - choose another type above the tree to change the type$", (m, a) => `«${a}» - не дата й не час (наприклад 2026-11-15, 2026-11-15T08:30:00Z, 08:30:00) - виберіть інший тип над деревом, щоб змінити тип`],
        ["^Opened \"(.+)\" - converted from (JSON Lines|\\w+), under the key \"value\", without the empty values \\(null\\)$", (m, a, b) => `«${a}» відкрито - перетворено з ${b}, під ключем «value», без порожніх значень (null)`],
        ["^Opened \"(.+)\" - converted from (JSON Lines|\\w+), under the key \"value\"$", (m, a, b) => `«${a}» відкрито - перетворено з ${b}, під ключем «value»`],
        ["^Opened \"(.+)\" - converted from (JSON Lines|\\w+), without the empty values \\(null\\)$", (m, a, b) => `«${a}» відкрито - перетворено з ${b}, без порожніх значень (null)`],
        ["^\\\\([uU]) needs (\\d) hexadecimal digits$", (m, a, b) => `Для \\${a} потрібно ${b} шістнадцяткових цифр`],
        ["^(\\\\[uU][0-9a-fA-F]+) is not a Unicode character$", (m, a) => `${a} - не символ Unicode`],
        ["^\"(.+)\" already has a value - it cannot be a table too$", (m, a) => `«${a}» уже має значення - воно не може бути ще й таблицею`],
        ["^\"(.+)\" is already a table - it cannot get a value too$", (m, a) => `«${a}» уже таблиця - вона не може мати ще й значення`],
        ["^\"(.+)\" is already defined as a table - it cannot be an array of tables too$", (m, a) => `«${a}» уже визначено як таблицю - воно не може бути ще й масивом таблиць`],
        ["^\"(.+)\" is already defined as a value - it cannot be an array of tables too$", (m, a) => `«${a}» уже визначено як значення - воно не може бути ще й масивом таблиць`],
        ["^\"(.+)\" is an array of tables - write \\[\\[(.+)\\]\\] for one more table$", (m, a, b) => `«${a}» - масив таблиць; напишіть [[${b}]] для ще однієї таблиці`],
        ["^\"(.+)\" is an array \\[ \\] written with = - it cannot get \\[\\[ \\]\\] tables too$", (m, a) => `«${a}» - масив [ ], записаний через =; він не може отримати ще й таблиці [[ ]]`],
        ["^\"(.+)\" is an inline table \\{ \\} - it cannot get more keys afterwards$", (m, a) => `«${a}» - вбудована таблиця { }; після неї не можна додати ключі`],
        ["^A \"=\" and a value are missing after the key \"(.*)\"$", (m, a) => `Після ключа «${a}» бракує «=» і значення`],
        ["^A comma is missing between the values of the array - found (.+)$", (m, a) => `Між значеннями масиву бракує коми - знайдено: ${FOUND(a)}`],
        ["^A \"=\" is missing after the key \"(.*)\"$", (m, a) => `Після ключа «${a}» бракує «=»`],
        ["^A key has only letters, digits, - and _ - put \"(.*)\" in quotes$", (m, a) => `У ключі лише літери, цифри, - і _ - візьміть «${a}» у лапки`],
        ["^A value is expected here - found (.+)$", (m, a) => `Тут очікується значення - знайдено: ${FOUND(a)}`],
        ["^Unknown escape \\\\(.*) in a string - write \\\\\\\\ for a backslash$", (m, a) => `Невідома екранувальна послідовність \\${a} у рядку - для зворотної косої риски пишіть \\\\`],
        ["^\",\" or \"\\}\" is expected here - found (.+)$", (m, a) => `Тут очікується «,» або «}» - знайдено: ${FOUND(a)}`],
        ["^The table \"(.+)\" is already defined by dotted keys - it cannot get a \\[header\\] too$", (m, a) => `Таблицю «${a}» уже визначено ключами з крапками - вона не може отримати ще й [заголовок]`],
        ["^The table \"(.+)\" is already defined with a \\[header\\] - write the key in its section$", (m, a) => `Таблицю «${a}» уже визначено [заголовком] - запишіть ключ у її розділі`],
        ["^This string is never closed - (\\'\\'\\'|\"\"\") is missing$", (m, a) => `Цей рядок не закрито - бракує ${a}`],
        ["^\"(.+)\" is no value - text needs quotes \\(\"…\"\\); other values are numbers, true, false, dates, \\[ \\] or \\{ \\}$", (m, a) => `«${a}» - не значення: текстові потрібні лапки ("…"); інші значення - числа, true, false, дати, [ ] або { }`],
        /* ---------- Template placeholders (?template=) ---------- */
        ['^A placeholder key goes in quotes: "(.+)"$', 'Заповнювач як ключ записується в лапках: "$1"'],
    ],
};
