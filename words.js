// Everything the program itself says, in German and in Russian. Both lists have the same entries.
// Narrators and sources in Russian are in names-ru.js (made by tools/names-ru.mjs).
(root=>{
'use strict'
const NB='\u00a0'
const de={
 code:'de',other:'ru',otherShort:'RU',otherName:'Русский язык',

 // numbers
 number:n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.'),
 hadiths:n=>de.number(n)+' '+(n===1?'Hadith':'Hadithe'),
 passages:n=>de.number(n)+' '+(n===1?'Textstelle':'Textstellen'),
 hits:n=>de.number(n)+' Treffer',
 volumes:n=>de.number(n)+' '+(n===1?'Buch':'Bücher'),
 chapters:n=>de.number(n)+' Kapitel',
 versions:n=>de.number(n)+' '+(n===1?'Fassung':'Fassungen'),

 // collections
 titles:['Sahih al-Buchari','Sahih Muslim','Sunan Abi Dawud','Kitab at-Tauhid','Madschmuʿ al-Fatawa','al-ʿAqida al-Wasitiyya','al-Usul ath-Thalatha','al-Qawaʿid al-Arbaʿ','Nawaqid al-Islam','Kaschf asch-Schubuhat','ar-Risala at-Tadmuriyya','al-ʿAqida al-Hamawiyya al-Kubra'],
 authors:['Imam al-Buchari','Imam Muslim','Abu Dawud','Muhammad ibn ʿAbd al-Wahhāb','Ibn Taimiyya','Ibn Taimiyya','Muhammad ibn ʿAbd al-Wahhāb','Muhammad ibn ʿAbd al-Wahhāb','Muhammad ibn ʿAbd al-Wahhāb','Muhammad ibn ʿAbd al-Wahhāb','Ibn Taimiyya','Ibn Taimiyya'],
 short:['Buchari','Muslim','Abu Dawud'],
 amount:(b,n)=>b<3?de.hadiths(n):b===4?'1 Auszug':de.passages(n),
 hadith:n=>'Hadith '+n,
 range:(low,high)=>'Nr. '+low+(high>low?' bis '+high:''),
 place:(b,no,inside)=>b<3?(no?'Buch '+no:'Einleitung')+(inside?', Nr. '+inside:''):b===3?(no?'Kapitel '+no:'Einleitung')+' · Seite '+inside:b>=5?(no?'Kapitel '+no:'Einleitung')+', Nr. '+inside:'Band 10 · Seite '+inside,
 credit:by=>'Überliefert von '+by,
 start:t=>t,
 grade:t=>t,
 kind:t=>t,
 contents:'Inhalt ansehen',

 // notes on a text
 free:'Sinngemäße Übersetzung',machine:'Примерный перевод',isnad:'Русский перевод: isnad.link',missing:'',
 weakWord:'Schwach',weak:'Schwach überliefert',weakSmall:'schwach überliefert',weakWhy:'Gelehrte stufen diese Überlieferung als nicht gesichert ein.',

 // frame
 nav:['Suche','Bibliothek','Favoriten'],menu:'Navigation',back:'Zurück',help:'Hilfe',close:'Schließen',history:'Suchverlauf',all:'Alle',

 // search
 hintAll:'Wort oder Nummer',hintBook:'Zitat oder Textstelle',hintNumber:'Hadith-Nr. oder Text',
 choose:'Sammlung oder Buch wählen',clear:'Suche löschen',done:'Fertig',
 examples:['Absicht','Geduld','Eltern','Fasten','Buchari 52'],tryOut:'Zum Ausprobieren',recent:'Zuletzt geöffnet',
 noHit:'Kein Treffer',noHitText:'Versuche ein einzelnes Wort, zum Beispiel „Geduld“, oder eine Nummer wie „Buchari 52“.',
 linkText:'Erkannt werden Links von sunnah.com zu Buchari, Muslim und Abu Dawud.',
 noNumber:'Diese Nummer gibt es nicht',upTo:(title,n)=>title+' geht bis Nummer '+n+'.',checkNumber:'Prüfe die Zahl oder suche mit einem Wort.',
 everywhere:'Überall suchen',preparing:'Die Suche wird vorbereitet …',
 allVolumes:'Alle Bücher',allChapters:'Alle Kapitel',
 hitsFor:(hits,word)=>hits+' für „'+word+'“',
 best:n=>'Das sind die '+n+' besten Treffer. Mit einem weiteren Wort wird die Suche genauer.',
 bookHead:'Buch',booksHead:'Bücher',foundIn:n=>'In den Texten gefunden: '+n,
 lens:['Buchari','Muslim','Abu Dawud','Tauhid','Fatawa','Wasitiyya','Usul','Qawaʿid','Nawaqid','Kaschf','Tadmuriyya','Hamawiyya'],lensLabel:'Buch wählen',
 shownIn:{ru:'Du hast auf Russisch gesucht, darum stehen die Texte auf Russisch.',ar:'Du hast auf Arabisch gesucht, darum steht der arabische Text da.'},
 didYouMean:t=>'Meintest du „'+t+'“?',linkFound:t=>'Link erkannt · '+t,
 whereTo:'Wo möchtest du suchen?',

 // a text
 both:'Original und Übersetzung',openOriginal:'Arabisches Original öffnen',arabicText:'Arabischer Text',hadithText:'Text des Hadith',
 goOn:'Weiterlesen',readHadith:'Ganzen Hadith lesen',readPassage:'Textstelle lesen',sourceOf:t=>'Quelle und Details · '+t,
 reading:'Lesebereich',textLanguage:'Sprache der Übersetzung',only:{de:'Deutsch',ru:'Русский'},excerptOf:'Deutsch · Auszug',excerpt:'Auszug',
 brief:'Kurz gesagt',chain:'Überlieferungskette',graded:t=>'Einstufung: '+t,
 toOriginal:'Zum Original',arabic:'Arabisch',showArabic:'Arabischen Text anzeigen',hideArabic:'Ausblenden',source:'Quelle ansehen',arabicFrom:'Arabischer Text: islamhouse.com',arabicWiki:'Arabischer Text: ar.wikisource.org',

 // listening
 player:'Audioplayer',position:'Wiedergabeposition',previous:'Vorheriger Text',next:'Nächster Text',
 play:'Anhören',pause:'Pause',playText:t=>t+' vorlesen',stop:'Wiedergabe beenden',
 from:n=>'Ab Teil '+n+' anhören.',tap:'Text antippen',part:(n,all)=>'Teil '+n+' von '+all,
 noVoice:{de:'Auf diesem Gerät fehlt eine deutsche Stimme.',ru:'Auf diesem Gerät fehlt eine russische Stimme.'},
 noSpeech:'Dieses Gerät kann nicht vorlesen.',noSound:'Vorlesen klappt gerade nicht. Bitte noch einmal antippen.',

 // library, favourites, history
 collections:'Hadith-Sammlungen',shelf:'Bücher',favourite:'Favorit',
 noFavourites:'Noch keine Favoriten',noFavouritesText:'Mit dem Lesezeichen speicherst du einen Hadith oder eine Textstelle.',toSearch:'Zur Suche',
 saved:'In Favoriten gespeichert',removed:'Aus Favoriten entfernt',
 past:'Verlauf',erase:'Löschen',noPast:'Verlauf ist leer',noPastText:'Hier findest du die zuletzt geöffneten Texte.',
 eraseAsk:'Suchverlauf löschen?',eraseText:'Alle Einträge im Verlauf werden entfernt. Deine Favoriten bleiben erhalten.',cancel:'Abbrechen',

 // sharing
 share:'Teilen',shareTo:'Teilen …',copy:'Text kopieren',save:'Bild sichern',
 card:'Zitatkarte mit Übersetzung und Original',cardOf:t=>'Zitatkarte: '+t,
 shareFailed:'Bitte Text kopieren oder Bild sichern.',marked:'Text zum Kopieren markiert',copied:'Text kopiert',

 // welcome and help
 welcome:'Willkommen',welcomeText:'Sahih al-Buchari, Sahih Muslim und Sunan Abi Dawud auf Deutsch und Arabisch, viele Texte auch auf Russisch. Dazu die Bücher Kitab at-Tauhid, al-ʿAqida al-Wasitiyya, vier kleine Schriften von Muhammad ibn ʿAbd al-Wahhāb und die Abhandlungen ar-Risala at-Tadmuriyya und al-ʿAqida al-Hamawiyya von Ibn Taimiyya.',begin:'Los geht’s',
 howTo:'So geht’s',goodToKnow:'Gut zu wissen',
 tips:[
  ['search','Suchen','Schreib ein Wort wie „Geduld“ oder eine Nummer wie „Buchari 52“. Deutsch, Russisch und Arabisch gehen.'],
  ['listen','Anhören','Tippe auf den großen Knopf. Im Lesebereich kannst du auf eine Stelle im Text tippen und ab dort hören.'],
  ['bookmark','Merken','Das Lesezeichen legt einen Hadith unter Favoriten ab.']
 ],
 browse:['books','Stöbern','In der Bibliothek findest du jede Sammlung nach Büchern geordnet.'],
 install:['phone','Als App behalten','Tippe in Safari auf Teilen und dann auf „Zum Home-Bildschirm“.'],
 facts:[
  'Nach dem ersten Laden funktioniert alles ohne Internet. Favoriten und Verlauf bleiben nur auf diesem Gerät.',
  'Vorgelesen wird mit der Stimme deines iPhones. Kein Ton? Schalte den Lautlos-Modus aus. Wenn der Bildschirm gesperrt wird, macht sie eine Pause. Eine schönere Stimme lädst du unter Einstellungen, Bedienungshilfen, Gesprochene Inhalte, Stimmen.',
  'ﷺ heißt „Friede und Segen seien auf ihm“, (r.a.) „möge Allah mit ihm oder ihr zufrieden sein“, (a.s.) „Friede sei auf ihm“.',
  '„Schwach überliefert“ bedeutet, dass Gelehrte die Überlieferung nicht als gesichert einstufen. „Sinngemäße Übersetzung“ gibt den Sinn wieder, nicht jedes Wort.',
  'Die deutschen Übersetzungen sind mit Hilfe von KI entstanden. Maßgeblich ist der arabische Text. Für religiöse Urteile frage bitte jemanden mit Fachwissen.',
  'Der arabische Text von al-ʿAqida al-Wasitiyya stammt von islamhouse.com (Ausgabe von ʿAlawi ibn ʿAbd al-Qadir as-Saqqaf).',
  'Der arabische Text von „Kaschf asch-Schubuhat“ stammt von islamhouse.com. Die Texte von „al-Usul ath-Thalatha“, „al-Qawaʿid al-Arbaʿ“ und „Nawaqid al-Islam“ stammen von ar.wikisource.org (Lizenz CC BY-SA). In den ersten beiden haben wir fehlende Suren- und Versnummern der Koranverse nach dem Koran ergänzt.',
  'Der arabische Text von  Sie sind nicht von einem Fachmann geprüft. Maßgeblich ist der arabische Text.'
 ],
 bot:['HadithSuche bei Telegram','Derselbe Bestand als Bot'],

 // first loading
 loading:'Hadithe werden geladen …',once:'Nur beim ersten Mal, etwa 12 MB. Danach geht alles ohne Internet.',again:'Erneut versuchen',
 offline:'Keine Verbindung. Beim ersten Öffnen wird einmal Internet gebraucht.',failed:'Das Laden hat nicht geklappt. Bitte versuche es noch einmal.',
 oldPhone:'Dieses Gerät braucht eine neuere iOS-Version (mindestens 16.4). Bitte aktualisiere es unter Einstellungen, Allgemein, Softwareupdate.'
}

// 1 хадис, 2 хадиса, 5 хадисов
const some=(n,one,few,many)=>ru.number(n)+NB+(n%10===1&&n%100!==11?one:n%10>1&&n%10<5&&(n%100<12||n%100>14)?few:many)
const big=t=>t.replace(/^\P{L}*\p{L}/u,x=>x.toUpperCase())
const GRADES=[['Sahih (authentisch)','Сахих (достоверный)'],['Hasan (gut)','Хасан (хороший)'],['Da‘if (schwach)','Да‘иф (слабый)'],['Schadhdh (abweichend, schwach)','Шазз (отклоняющийся, слабый)'],
 ['Mursal (schwach, Kette unterbrochen)','Мурсаль (слабый, цепочка прервана)'],['Munkar (abgelehnt, schwach)','Мункар (отвергаемый, слабый)'],['Mawdu‘ (erfunden)','Мауду‘ (выдуманный)'],
 ['Aussage eines Gefährten','слова сподвижника'],['Aussage eines Nachfolgers, kein Prophetenwort','слова таби‘ина (ученика сподвижников), не слова Пророка ﷺ'],['vielfach überliefert','передан многими путями'],['nur die Kette','только цепочка передатчиков'],
 ['al-Albani','аль-Албани'],['Muhammad Muhyi ad-Din Abd al-Hamid','Мухаммад Мухйиддин Абд аль-Хамид'],['Schuaib al-Arnaut','Шу‘айб аль-Арнаут'],['Zubair Ali Zai','Зубайр Али Заи']]
const KINDS={'Überschrift':'Заголовок',Text:'Текст',Koranvers:'Аят Корана',Ausspruch:'Высказывание',Hadith:'Хадис',Lehrpunkt:'Вывод',Auszug:'Отрывок'}
const ru={
 code:'ru',other:'de',otherShort:'DE',otherName:'Deutsch',

 number:n=>String(n).replace(/\B(?=(\d{3})+$)/g,NB),
 hadiths:n=>some(n,'хадис','хадиса','хадисов'),
 passages:n=>some(n,'отрывок','отрывка','отрывков'),
 hits:n=>some(n,'результат','результата','результатов'),
 volumes:n=>some(n,'книга','книги','книг'),
 chapters:n=>some(n,'глава','главы','глав'),
 versions:n=>some(n,'вариант','варианта','вариантов'),

 titles:['Сахих аль-Бухари','Сахих Муслим','Сунан Абу Дауда','Китаб ат-Таухид','Маджму аль-Фатава','Аль-Акыда аль-Васитыя','Аль-Усуль ас-саляса','Аль-Кава‘ид аль-арба‘','Навакид аль-Ислам','Кашф аш-шубухат','Ат-Тадмурия','Аль-Хамавийя'],
 authors:['Имам аль-Бухари','Имам Муслим','Абу Дауд','Мухаммад ибн Абд аль-Ваххаб','Ибн Таймия','Ибн Таймия','Мухаммад ибн Абд аль-Ваххаб','Мухаммад ибн Абд аль-Ваххаб','Мухаммад ибн Абд аль-Ваххаб','Мухаммад ибн Абд аль-Ваххаб','Ибн Таймия','Ибн Таймия'],
 short:['Бухари','Муслим','Абу Дауд'],
 amount:(b,n)=>b<3?ru.hadiths(n):b===4?ru.passages(n)+' · на немецком':ru.passages(n),
 hadith:n=>'Хадис '+n,
 range:(low,high)=>'№'+NB+low+(high>low?'–'+high:''),
 place:(b,no,inside)=>b<3?(no?'Книга '+no:'Введение')+(inside?', № '+inside:''):b===3?(no?'Глава '+no:'Введение')+' · с. '+inside:b>=5?(no?'Глава '+no:'Введение')+', № '+inside:'Том 10 · с. '+inside,
 credit:by=>{
  if(/^(?:другая |сподвижник не назван|передатчик |неизвестный )/.test(by))return big(by)
  const people=by.replace(/\([^()]*\)/g,'').replace(/\([^()]*\)/g,'').split(/[,;] (?:со слов|от|по словам|свидетель:|жена|мать|вольноотпущенник|муэдзин|человек|через|о|вероятно|служивший|принёсших) /)[0]
  return (/^(?:два|две|люди|жители|дяди|несколько|сподвижники) /.test(people+' ')||/(?: и |, |;)/.test(people)?'Передают ':'Передаёт ')+by
 },
 start:big,
 grade:t=>GRADES.reduce((s,[a,b])=>s.replaceAll(a,b),t),
 kind:t=>KINDS[t]||t,
 contents:'содержание',

 free:'Смысловой перевод',machine:'Примерный перевод',isnad:'Русский перевод: isnad.link',missing:'Пока только на немецком',
 weakWord:'Слабый',weak:'Слабый хадис',weakSmall:'слабый хадис',weakWhy:'Учёные не считают это предание достоверно установленным.',

 nav:['Поиск','Библиотека','Избранное'],menu:'Меню',back:'Назад',help:'Помощь',close:'Закрыть',history:'История',all:'Все',

 hintAll:'Слово или номер',hintBook:'Цитата или отрывок',hintNumber:'Номер или текст',
 choose:'Выбрать сборник или книгу',clear:'Очистить поиск',done:'Готово',
 examples:['Намерение','Терпение','Родители','Пост','Бухари 52'],tryOut:'Попробуйте',recent:'Недавно открытые',
 noHit:'Ничего не найдено',noHitText:'Попробуйте одно слово, например «терпение», или номер, например «Бухари 52».',
 linkText:'Распознаются ссылки sunnah.com на Бухари, Муслима и Абу Дауда.',
 noNumber:'Такого номера нет',upTo:(title,n)=>title+': номера до '+n+'.',checkNumber:'Проверьте число или ищите по слову.',
 everywhere:'Искать везде',preparing:'Поиск готовится …',
 allVolumes:'Все книги',allChapters:'Все главы',
 hitsFor:(hits,word)=>'«'+word+'»: '+hits,
 best:n=>'Показаны '+n+' лучших результатов. Добавьте ещё слово, чтобы уточнить поиск.',
 bookHead:'Книга',booksHead:'Книги',foundIn:n=>'Найдено в текстах: '+n,
 lens:['Бухари','Муслим','Абу Дауд','Таухид','Фатава','Васитыя','Усуль','Кава‘ид','Навакид','Кашф','Тадмурия','Хамавийя'],lensLabel:'Выбрать книгу',
 shownIn:{de:'Вы искали по-немецки, поэтому тексты показаны на немецком.',ar:'Вы искали по-арабски, поэтому показан арабский текст.'},
 didYouMean:t=>'Вы имели в виду «'+t+'»?',linkFound:t=>'Ссылка распознана · '+t,
 whereTo:'Где искать?',

 both:'Оригинал и перевод',openOriginal:'Открыть арабский оригинал',arabicText:'Арабский текст',hadithText:'Текст хадиса',
 goOn:'Читать дальше',readHadith:'Читать весь хадис',readPassage:'Читать отрывок',sourceOf:t=>'Источник и сведения · '+t,
 reading:'Область чтения',textLanguage:'Язык перевода',only:{de:'На немецком',ru:'На русском'},excerptOf:'На немецком · отрывок',excerpt:'Отрывок',
 brief:'Коротко',chain:'Цепочка передатчиков',graded:t=>'Оценка: '+t,
 toOriginal:'К оригиналу',arabic:'На арабском',showArabic:'Показать арабский текст',hideArabic:'Скрыть',source:'Открыть источник',arabicFrom:'Арабский текст: islamhouse.com',arabicWiki:'Арабский текст: ar.wikisource.org',

 player:'Проигрыватель',position:'Место воспроизведения',previous:'Предыдущий текст',next:'Следующий текст',
 play:'Слушать',pause:'Пауза',playText:t=>'Слушать: '+t,stop:'Остановить',
 from:n=>'Слушать с части '+n+'.',tap:'Нажмите на текст',part:(n,all)=>'Часть '+n+' из '+all,
 noVoice:{de:'На этом устройстве нет немецкого голоса.',ru:'На этом устройстве нет русского голоса.'},
 noSpeech:'Это устройство не умеет читать вслух.',noSound:'Сейчас прочитать не получилось. Нажмите ещё раз.',

 collections:'Сборники хадисов',shelf:'Книги',favourite:'В избранное',
 noFavourites:'Пока пусто',noFavouritesText:'Закладкой можно сохранить хадис или отрывок.',toSearch:'К поиску',
 saved:'Добавлено в избранное',removed:'Удалено из избранного',
 past:'История',erase:'Очистить',noPast:'История пуста',noPastText:'Здесь появятся недавно открытые тексты.',
 eraseAsk:'Очистить историю?',eraseText:'Все записи истории будут удалены. Избранное останется.',cancel:'Отмена',

 share:'Поделиться',shareTo:'Поделиться …',copy:'Копировать',save:'Скачать',
 card:'Карточка с переводом и оригиналом',cardOf:t=>'Карточка: '+t,
 shareFailed:'Скопируйте текст или скачайте картинку.',marked:'Текст выделен для копирования',copied:'Текст скопирован',

 welcome:'Добро пожаловать',welcomeText:'Сахих аль-Бухари, Сунан Абу Дауда, Китаб ат-Таухид, Аль-Акыда аль-Васитыя, четыре малые книги Мухаммада ибн Абд аль-Ваххаба и трактаты «Ат-Тадмурия» и «Аль-Хамавийя» Ибн Таймии полностью на русском, Сахих Муслим пока частично. У каждого текста есть арабский оригинал.',begin:'Начать',
 howTo:'Как пользоваться',goodToKnow:'Полезно знать',
 tips:[
  ['search','Поиск','Напишите слово, например «терпение», или номер, например «Бухари 52». Можно искать по-русски, по-немецки и по-арабски.'],
  ['listen','Слушать','Нажмите на большую кнопку. При чтении можно нажать на любое место текста и слушать оттуда.'],
  ['bookmark','Сохранить','Закладка добавляет хадис в избранное.']
 ],
 browse:['books','Листать','В библиотеке каждый сборник разложен по книгам.'],
 install:['phone','Оставить как приложение','В Safari нажмите «Поделиться», затем «На экран „Домой“».'],
 facts:[
  'После первой загрузки всё работает без интернета. Избранное и история остаются только на этом устройстве.',
  'Читает голос вашего iPhone. Нет звука? Выключите бесшумный режим. Когда экран блокируется, чтение останавливается. Более приятный голос можно загрузить в Настройках: Универсальный доступ, Устный контент, Голоса.',
  'ﷺ означает «мир ему и благословение Аллаха», (р.а.) «да будет доволен им или ею Аллах», (а.с.) «мир ему».',
  '«Слабый хадис» означает, что учёные не считают это предание достоверно установленным. «Смысловой перевод» и «Примерный перевод» передают смысл, а не каждое слово.',
  'Где русского перевода ещё нет, показан немецкий.',
  'Русские переводы без пометки «Примерный перевод» взяты с сайта isnad.link (перевод аль-Бухари основан на переводе Абдуллы Нирши). У каждого такого хадиса это указано.',
  'Немецкие переводы и тексты с пометкой «Примерный перевод» сделаны с помощью ИИ. Главным остаётся арабский текст. С религиозными вопросами обращайтесь к знающим людям.',
  'Арабский текст «Аль-Акыды аль-Васитыи» взят с сайта islamhouse.com (издание Алави ибн Абд аль-Кадира ас-Саккафа).',
  'Арабский текст «Кашф аш-шубухат» взят с сайта islamhouse.com, а «Аль-Усуль ас-саляса», «Аль-Кава‘ид аль-арба‘» и «Навакид аль-Ислам» — с сайта ar.wikisource.org (лицензия CC BY-SA). В первых двух недостающие номера сур и аятов мы добавили сами, сверив их с текстом Корана.',
  'Арабский текст «Ат-Тадмурии» взят с сайта ar.wikisource.org (лицензия CC BY-SA). В цифровом списке были опечатки; мы их исправили и добавили номера аятов там, где аят встречается в Коране только один раз. В некоторых местах оригинал неполон; тогда в переводе стоит пояснение в круглых скобках.',
   'Арабский текст «Аль-Хамавийи» тоже взят с сайта ar.wikisource.org (лицензия CC BY-SA). Он оцифрован с ошибками, мы исправили их, сверяя с текстом Корана. В повреждённых местах перевод передаёт смысл, а пропуски стоят в круглых скобках.',
   'Русские и немецкие тексты этих четырёх книг и трактатов «Ат-Тадмурия» и «Аль-Хамавийя» — наши собственные переводы с помощью ИИ. Знающим человеком они не проверялись. Главным остаётся арабский текст.'
 ],
 bot:['HadithSuche в Telegram','Те же хадисы в боте'],

 loading:'Загружаются хадисы …',once:'Только в первый раз, около 12 МБ. Потом всё работает без интернета.',again:'Попробовать снова',
 offline:'Нет соединения. При первом открытии нужен интернет.',failed:'Загрузить не получилось. Попробуйте ещё раз.',
 oldPhone:'Этому устройству нужна более новая версия iOS (не ниже 16.4). Обновите её: Настройки, Основные, Обновление ПО.'
}

// Books and chapters in the order of the collections.
const list=t=>t.trim().split(/\s*\n\s*/)
ru.contentsOf=[list(`
Книга о начале откровения
Книга веры
Книга знания
Книга омовения (вуду)
Книга полного омовения (гусль)
Книга месячных
Книга таяммума (очищения землёй)
Книга молитвы
Книга о времени молитв
Книга азана
Книга пятничной молитвы
Книга молитвы страха
Книга двух праздников (ид)
Книга молитвы витр
Книга молитвы о дожде (истиска)
Книга о затмениях солнца и луны (кусуф)
Книга о земных поклонах при чтении Корана
Книга о сокращении молитвы (каср)
Книга ночной молитвы (тахаджуд)
Книга о достоинстве мечетей Мекки и Медины
Книга о действиях во время молитвы
О забывчивости в молитве
Книга похорон (джаназа)
Книга закята
Книга хаджа
Книга умры
Книга о тех, кому помешали совершить хадж
Книга о наказании за охоту во время хаджа
Книга о достоинствах Медины
Книга поста
Книга ночной молитвы в рамадан (таравих)
Книга о достоинстве ночи предопределения
Книга итикафа (уединения в мечети)
Книга торговли
Книга о продаже с предоплатой (салям)
Книга о преимущественном праве покупки (шуф‘а)
Книга о найме и аренде (иджара)
Книга о переводе долга (хаваля)
Книга о поручительстве (кафаля)
Книга о представительстве (вакаля)
Книга земледелия
Книга о распределении воды
Книга о займах, уплате долгов, запрете распоряжаться имуществом и банкротстве
Книга о тяжбах
Книга о находках
Книга о притеснениях
Книга о совместном владении
Книга о залоге
Книга об освобождении рабов
Книга о выкупе рабами своей свободы (мукатаба)
Книга о подарках
Книга свидетельств
Книга примирения
Книга условий
Книга завещаний
Книга джихада и походов
Книга о пятой части добычи (хумус)
Книга о джизье и мирных договорах
Книга о начале творения
Книга о пророках
Книга о достоинствах Пророка ﷺ и его сподвижников
Книга о достоинствах сподвижников Пророка ﷺ
Книга о достоинствах ансаров (помощников из Медины)
Книга военных походов (магази)
Книга толкования Корана (тафсир)
Книга о достоинствах Корана
Книга брака (никах)
Книга развода
Книга о расходах на семью
Книга о еде
Книга акыки (жертвы по случаю рождения)
Книга об охоте и забое
Книга о жертвенных животных (удхия)
Книга о напитках
Книга о больных
Книга о лечении (медицина)
Книга об одежде
Книга благонравия (адаб)
Книга об испрашивании разрешения
Книга мольб (дуа)
Книга о смягчении сердец
Книга предопределения
Книга клятв и обетов
Книга об искуплении клятв
Книга о долях наследства (фараид)
Книга о наказаниях (худуд)
Книга о выкупе за кровь (дият)
Книга о вероотступниках
Книга о принуждении
Книга об уловках (хияль)
Книга о толковании снов
Книга смут и конца времён (фитан)
Книга о судебных решениях
Книга о пожеланиях
Книга об одиночных сообщениях (принятие вести от правдивого)
Книга о следовании Корану и Сунне
Книга единобожия (таухид)`),list(`
Введение
Книга веры
Книга очищения
Книга месячных
Книга молитвы
Книга мечетей и мест молитвы
Книга молитвы путников
Книга пятничной молитвы
Книга двух праздничных молитв
Книга молитвы о дожде (истиска)
Книга о затмениях солнца и луны (кусуф)
Книга похорон
Книга закята
Книга поста
Книга итикафа
Книга хаджа
Книга брака
Книга о кормлении грудью
Книга развода
Книга о взаимном проклятии супругов (лиан)
Книга об освобождении рабов
Книга торговых сделок
Книга о сдаче садов за долю урожая (мусака)
Книга о долях наследства (фараид)
Книга о дарениях
Книга завещаний
Книга обетов
Книга клятв
Книга о клятвах, разбойниках (мухарибах), возмездии (кысас) и выкупе за кровь (дия)
Книга о наказаниях (худуд)
Книга о судебных решениях
Книга о находках
Книга джихада и походов
Книга о правлении (имара)
Книга об охоте, забое и о том, что можно есть
Книга о жертвенных животных (удхия)
Книга о напитках
Книга об одежде и украшениях
Книга о правилах поведения (адаб)
Книга о приветствиях
Книга о правильных словах
Книга о поэзии
Книга о снах
Книга о достоинствах
Книга о достоинствах сподвижников
Книга о благочестии и родственных связях
Книга предопределения (кадар)
Книга знания
Книга о поминании Аллаха, мольбах, покаянии и просьбе о прощении
Книга о преданиях, смягчающих сердца
Книга покаяния
Книга о лицемерах
Книга о Дне воскресения, рае и аде
Книга о рае, его описании, благах и обитателях
Книга о смутах и признаках Часа
Книга об отречении от мирского и смягчении сердец
Книга толкования Корана (тафсир)`),list(`
Книга очищения
Книга молитвы
Книга молитвы о дожде
Книга молитвы: молитва в пути
Книга молитвы: добровольные молитвы
Книга молитвы: ночная молитва и рамадан
Книга молитвы: земные поклоны при чтении Корана
Книга молитвы: молитва витр
Книга закята
Книга о находках
Книга обрядов хаджа (манасик)
Книга брака (никах)
Книга развода (талак)
Книга поста
Книга джихада
Книга о жертвенных животных
Книга об охоте
Книга завещаний
Книга о долях наследства
Книга о податях, добыче фай и правлении
Книга похорон (джаназа)
Книга клятв и обетов
Книга торговли
Книга о найме и аренде (иджара)
Книга о судействе (акдия)
Книга знания
Книга о напитках
Книга о еде
Книга о лечении (медицина)
Книга о гадании и приметах (кахана и тыяра)
Книга об освобождении рабов
Книга о чтениях Корана (кыраат)
Книга о банях
Книга об одежде
Книга о расчёсывании волос и уходе за собой
Книга о перстнях-печатках
Книга о смутах и сражениях (фитан и маляхим)
Книга о Махди
Книга о великих сражениях
Книга о наказаниях (худуд)
Книга о выкупе за кровь
Книга Сунны
Книга о правилах поведения (адаб)`),list(`
Книга единобожия (введение)
О достоинстве единобожия и о том, какие грехи оно стирает
Кто осуществил единобожие, войдёт в рай без расчёта
О страхе перед ширком
Призыв к свидетельству, что нет божества, кроме Аллаха
Разъяснение единобожия и свидетельства «Ля иляха илляллах»
К ширку относится ношение колец, нитей и подобного, чтобы устранить или отвести беду
Что сказано о заклинаниях (рукья) и амулетах
О том, кто ищет благодати у дерева, камня и подобного
Что сказано о жертвоприношении не ради Аллаха
Не приносят жертву Аллаху там, где приносят жертвы не ради Аллаха
К ширку относится обет, данный не Аллаху
К ширку относится обращение за защитой не к Аллаху
К ширку относится мольба о помощи не к Аллаху
Слова Аллаха о тех, кого придают Ему в сотоварищи, хотя они ничего не творят (7:191)
Слова Аллаха: «…когда страх покинет их сердца, они скажут: „Что сказал ваш Господь?“» (34:23)
О заступничестве
Слова Аллаха: «Поистине, ты не ведёшь прямым путём тех, кого любишь» (28:56)
Причина неверия людей и отхода от религии — чрезмерность в отношении праведников
О строгом осуждении того, кто поклоняется Аллаху у могилы праведника, и тем более того, кто поклоняется ему самому
Чрезмерность в отношении могил праведников превращает их в идолов
Как Избранник ﷺ оберегал единобожие и закрывал все пути к ширку
О том, что некоторые из этой общины будут поклоняться идолам
Что сказано о колдовстве
Разъяснение некоторых видов колдовства
Что сказано о прорицателях и подобных им
Что сказано о нушре (снятии колдовства)
Что сказано о дурных приметах (татайюр)
Что сказано об астрологии
Что сказано о приписывании дождя звёздам
Слова Аллаха: «Среди людей есть такие, которые приравнивают к Аллаху других и любят их, как любят Аллаха» (2:165)
Слова Аллаха: «Это — лишь шайтан, который пугает своими приверженцами» (3:175)
Слова Аллаха: «На Аллаха уповайте, если вы верующие» (5:23)
Слова Аллаха: «Неужели они не опасаются хитрости Аллаха?» (7:99)
К вере в Аллаха относится терпение перед Его предопределением
Что сказано о показухе (рия)
К ширку относится совершение дел ради мирского
О том, кто подчиняется учёным и правителям в запрете дозволенного Аллахом или дозволении запретного
Слова Аллаха о тех, кто лишь утверждает, что уверовал (4:60)
О том, кто отрицает что-либо из имён и качеств Аллаха
Слова Аллаха: «Они узнают милость Аллаха, а затем отрицают её» (16:83)
Слова Аллаха: «Не придавайте же Аллаху равных, ведь вы знаете» (2:22)
Что сказано о том, кому мало клятвы Аллахом
О словах «Так пожелал Аллах и пожелал ты»
Кто бранит время, тот причиняет обиду Аллаху
О том, чтобы называться «судьёй судей» и подобным
О почитании имён Аллаха и смене имени ради этого
О том, кто шутит над тем, где упомянуты Аллах, Коран или Посланник
Слова Аллаха о том, кто после беды вкусил милость и сказал: «Это моё» (41:50)
Слова Аллаха о родителях, которым Он даровал праведного ребёнка (7:190)
Слова Аллаха: «У Аллаха — прекраснейшие имена, взывайте же к Нему через них» (7:180)
Не говорят: «Мир Аллаху»
Не говорят: «О Аллах, прости меня, если пожелаешь»
Не говорят: «мой раб» и «моя рабыня»
Не отказывают тому, кто просит ради Аллаха
Ради Лика Аллаха просят только рая
Что сказано о слове «если бы»
Запрет бранить ветер
Слова Аллаха о тех, кто думал об Аллахе неподобающее, как думали во времена невежества (3:154)
Что сказано об отрицающих предопределение
Что сказано о создателях изображений
Что сказано о частых клятвах
Что сказано о защите Аллаха и защите Его Пророка (зимма)
Что сказано о самонадеянных клятвах за Аллаха
Аллаха не просят быть заступником перед Его творениями
Как Пророк ﷺ оберегал границы единобожия и закрывал пути к ширку
Слова Аллаха: «Не оценили они Аллаха должным образом» (39:67)`),list(`
Что такое поклонение?`),list(`
Вступление
Вера в качества Аллаха
Сура «Искренность» и Аят аль-Курси
Первый и Последний, жизнь, знание и сила
Слух, зрение и воля
Любовь и милость
Довольство, гнев и неприязнь
Приход Аллаха в День воскресения
Лик, Руки и Глаза
Аллах слышит и видит
Хитрость против Его врагов
Прощение и могущество; нет равного Ему
У Аллаха нет ни сына, ни сотоварища
Вознесение над Троном и высота Аллаха
Аллах с Его творениями
Речь Аллаха
Верующие увидят Аллаха
Качества Аллаха в Сунне
Приверженцы Сунны — середина между течениями
Высота Аллаха, Его близость и то, что Он с творениями
Коран — Речь Аллаха; лицезрение Аллаха
Вера в Последний день
Вера в предопределение
Вера — это слова и дела
Сподвижники и семья Пророка ﷺ
Чудеса приближённых Аллаха
Путь приверженцев Сунны
Нравы приверженцев Сунны`),list(`
Четыре вопроса, которые нужно изучить
Три вещи, которые должен знать каждый мусульманин
Религия Ибрахима и три основы
Первая основа: знание Господа
Виды поклонения
Вторая основа: Ислам и его столпы
Иман (вера) и его столпы
Ихсан и хадис о Джибриле
Третья основа: знание Пророка ﷺ
Воскрешение и расчёт
Посланники и тагут`),list(`
Вступление
Первое правило: многобожники признавали Аллаха Творцом
Второе правило: близость и заступничество
Третье правило: чему поклонялись многобожники
Четвёртое правило: ширк многобожников нашего времени`),list(`
Вступление
Десять вещей, нарушающих Ислам
Заключение`),list(`
Единобожие в поклонении — первая задача посланников
Многобожники признавали Аллаха Господом
Слова «Нет божества, кроме Аллаха» означают единобожие в поклонении
Милость единобожия: радость о ней и страх её потерять
У пророков и друзей Аллаха есть враги
Вооружиться Кораном и Сунной против сомнений
Ответ на сомнения: в целом и по частям
Мольба — это поклонение
Дозволенное и многобожническое заступничество
Обращение к праведникам — ширк
Ширк прежних был легче ширка нашего времени
Сомнение: кто выполняет часть обязанностей, тот не неверующий
Тот, кто по неведению впал в ширк и раскаялся
Достаточно ли слов «Нет божества, кроме Аллаха»?
Просьба о помощи к присутствующему и к другим
Единобожие сердцем, языком и делом`),list(`
Вступление: предмет и устройство трактата
Подтверждение одних свойств — подтверждение остальных
Суждение о свойствах подобно суждению о сущности
Какие свойства подтверждаются
Итоговая глава
Второе правило: вера в то, о чём сообщил Посланник
Третье правило: явный смысл текстов
Четвёртое правило: свойства Аллаха отличны от свойств творений
Пятое правило: знание о том, о чём нам сообщено
Шестое правило: что можно и чего нельзя отрицать и утверждать об Аллахе
Путь тех, кто отрицает свойства
Кто подтверждает одни свойства, должен подтвердить и остальные
Седьмое правило: то, на что указывает предание, познаётся и разумом
Единобожие в поклонении
Вторая основа: право Посланника
Растворение (фана) у суфиев и других: три вида`),list(`
Вопрос и ответ, верность Корану, Сунне и саляфам
Лучшие поколения и ложное мнение, будто поздние знают больше
Доводы из Корана и Сунны о возвышенности Аллаха над Троном
Ни один салаф не возражал, и истоки отрицания
Общее правило и три группы уклонившихся
Ранние имамы: аль-Аузаи, Малик, Рабиа и Ибн аль-Маджишун
Абу Ханифа и имамы о возвышенности Аллаха
Суждение имамов о джахмитах
Ибн Аби Заманин, аль-Хаттаби и другие свидетели учения саляфов
Аль-Мухасиби и Ибн Хафиф об именах и свойствах Аллаха
Ибн Хафиф о вере суфиев и ложных путях
Другие свидетели: аль-Джилани, Ибн Абд аль-Барр, аль-Байхаки, Абу Яла
Аль-Ашари в «Макалят» и «Ибана»
Аль-Бакиллани и аль-Джувейни, свидетели из числа каламистов
Нет противоречия в текстах, и шесть способов понимания
Заключение и мольба о прямом пути`)]

// The language for a first visit: Russian where the phone speaks Russian or a language whose speakers mostly read it.
const READS_RU=/^(?:ru|be|kk|ky|uz|tg|tk|tt|ba|ce|inh|av|kum|lez|dar|os)\b/i
const guess=()=>{
 for(const l of navigator.languages?.length?navigator.languages:[navigator.language||'de']){
  if(READS_RU.test(l))return 'ru'
  if(/^de\b/i.test(l))return 'de'
 }
 return 'de'
}
root.HadithWords={de,ru,guess}
})(window)
