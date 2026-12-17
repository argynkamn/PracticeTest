# KM02 v9 — content fixes

## Source question 2

Төмендегі деректер типтерінің қайсысы өзгермейтін (immutable) болып табылады?

Correct: D. tuple өзгермейтін (immutable) тип. list, set және bytearray өзгертіледі.

- A) list
- B) set
- C) bytearray
- D) tuple

## Source question 23

students кестесінде топ атауы "group" деп аталатын бағанда сақталған. Әр топтағы студенттер санын қай сұраныс дұрыс есептейді?

Correct: A. group — SQL-де арнайы сөз, сондықтан баған атауы ретінде қос тырнақшаға алынады. GROUP BY топтар бойынша COUNT(*) есептейді.

- A) SELECT "group", COUNT(*) FROM students GROUP BY "group";
- B) SELECT "group", COUNT(*) FROM students WHERE "group";
- C) SELECT "group", SUM(id) FROM students GROUP BY "group";
- D) SELECT "group", COUNT(*) FROM students ORDER BY "group";

## Source question 48

Алгоритмнің шектеулі қадамнан кейін міндетті түрде аяқталуын білдіретін қасиет қалай аталады?

Correct: C. Шектеулілік (аяқталу) алгоритмнің шектеулі қадам санынан кейін тоқтауын білдіреді.

- A) Дискреттілік
- B) Анықтылық
- C) Шектеулілік
- D) Жалпылық

## Source question 62

Қай сұраныс clients кестесіндегі әр қаланы қайталанбайтын түрде шығарады?

Correct: A. DISTINCT қайталанатын city мәндерін алып тастайды. Қалған сұраныстар қайталанатын мәндерді сақтай алады немесе PostgreSQL-де жарамсыз синтаксис.

- A) SELECT DISTINCT city FROM clients;
- B) SELECT city FROM clients;
- C) SELECT city FROM clients ORDER BY city;
- D) SELECT UNIQUE city FROM clients;

## Source question 100

Қай шарт бағасы 100-ден 500-ге дейінгі (қоса алғанда) тауарларды таңдайды?

Correct: A. BETWEEN екі шекараны да қамтиды. B жоғарғы шекараны қоспайды.

- A) price BETWEEN 100 AND 500
- B) price >= 100 AND price < 500
- C) price IN (100, 500)
- D) price > 100 AND price < 500

## Source question 101

SELECT COUNT(*) FROM orders WHERE amount > 1000; сұранысы нені қайтарады?

Correct: D. COUNT(*) WHERE шартына сәйкес келетін жолдардың санын есептейді.

- A) amount мәні 1000-нан төмен тапсырыстар тізімін
- B) orders кестесіндегі барлық тапсырыстың жалпы сомасын
- C) amount мәні 1000-нан жоғары тапсырыстардың өзін
- D) amount мәні 1000-нан жоғары тапсырыстар санын

## Source question 112

PyQt5-те терезенің тақырыбын қандай әдіспен орнатуға болады?

Correct: A. setWindowTitle() терезенің тақырыбын орнатады. windowTitle() тақырыпты тек оқиды.

- A) setWindowTitle("Менің терезем")
- B) windowTitle("Менің терезем")
- C) setTitle("Менің терезем")
- D) setCaption("Менің терезем")

## Source question 134

from datetime import datetime импорты орындалған болса, ағымдағы күн мен уақытты қалай алуға болады?

Correct: B. datetime класын тікелей импорттағандықтан, ағымдағы уақыт datetime.now() арқылы алынады.

- A) datetime.date.today()
- B) datetime.now()
- C) datetime.datetime.now()
- D) time.time()

## Source question 144

psycopg2-де позициялық параметрді белгілеу үшін қандай placeholder қолданылады?

Correct: A. psycopg2-де позициялық параметр %s арқылы беріледі; %(name)s — атаулы параметр.

- A) %s
- B) ?
- C)  :name
- D) %(name)s

## Source question 158

QLineEdit мәтін енгізу өрісіндегі мәтінді тазартатын әдіс қайсы?

Correct: A. clear() енгізілген мәтінді өшіреді. setCursorPosition() тек курсор орнын өзгертеді.

- A) clear()
- B) setCursorPosition(0)
- C) selectAll()
- D) setPlaceholderText('')

## Source question 159

Көрініп тұрған виджетке w.hide() шақырылса, не болады?

Correct: D. hide() виджетті жасырады, бірақ объектіні жоймайды. Оны кейін show() арқылы қайта көрсетуге болады.

- A) Терезе жабылады және объект жойылады
- B) Виджет жойылады
- C) Виджеттің өлшемі өзгереді
- D) Виджет экраннан жасырылады, бірақ объект сақталады

## Source question 193

QWidget объектісін жасамас бұрын қандай әрекет міндетті түрде орындалуы керек?

Correct: A. Кез келген QWidget жасалмас бұрын QApplication объектісі құрылуы керек. Әйтпесе Qt қосымшасы қате аяқталуы мүмкін.

- A) QApplication объектісін құру
- B) QTimer объектісін іске қосу
- C) QMainWindow мұрагерін анықтау
- D) QWidget-ті файлға сақтау

## Source question 197

Қай PyQt5 виджеті элементтерді ұяшықтары бар кесте түрінде өзі сақтап, көрсетуге арналған (item-based)?

Correct: A. QTableWidget — item-based кестелік виджет. QTableView әдетте model-view архитектурасымен қолданылады.

- A) QTableWidget
- B) QTableView
- C) QTreeWidget
- D) QLabel

## Source question 214

import random командасы орындалған жағдайда тізімнің бір кездейсоқ элементін қай функция қайтарады?

Correct: A. random модулі импортталған жағдайда random.choice(sequence) тізімнен бір кездейсоқ элемент қайтарады.

- A) random.choice()
- B) choice()
- C) random.shuffle()
- D) random.sample()

## Source question 228

Виджетті жоймай, тек жасыру үшін қай QWidget әдісін қолдануға болады?

Correct: A. hide() виджетті жасырады. setEnabled(False) оны өшірмейді, тек белсенділігін шектейді.

- A) hide()
- B) close()
- C) setEnabled(False)
- D) deleteLater()

## Source question 247

Алгоритмнің шексіз орындалуы оның қай қасиетінің бұзылғанын көрсетеді?

Correct: A. Алгоритм шектеулі қадамнан кейін аяқталуы керек. Шексіз орындалу шектеулілік қасиетін бұзады.

- A) Шектеулілік
- B) Дискреттілік
- C) Анықтылық
- D) Жалпылық

## Source question 259

Бөлгіші «;» болатын CSV-файлды әр жолды тізім (list) түрінде оқу үшін қандай объект құрылады?

Correct: A. csv.reader әр жолды мәндер тізімі ретінде қайтарады. DictReader жолды сөздік ретінде береді.

- A) csv.reader(f, delimiter=';')
- B) csv.reader(f, delimiter=',')
- C) csv.DictReader(f, delimiter=';')
- D) csv.writer(f, delimiter=';')

## Source question 306

SQL-инъекция дегеніміз не?

Correct: A. SQL-инъекция — енгізу өрістері арқылы SQL сұранысына зиянды код енгізіп, сұраныстың бастапқы логикасын өзгерту әрекеті.

- A) Пайдаланушы енгізген деректер арқылы сұранысқа зиянды SQL-код енгізу әрекеті
- B) Деректер қорын резервтік көшіру тәсілі
- C) Кестелерді біріктіру алгоритмі
- D) Параметрленген сұраныстарды қауіпсіз қолдану әдісі

## Source question 328

if … else операторы алгоритмнің қай құрылымына жатады?

Correct: C. if … else шартқа байланысты орындалу бағытын таңдайды, сондықтан тармақталу құрылымына жатады.

- A) Дискреттілік
- B) Циклдік алгоритм
- C) Тармақталу алгоритмі
- D) Сызықтық алгоритм

## Source question 341

SQL-де WHERE шартындағы NULL = NULL салыстыруының логикалық нәтижесі қандай?

Correct: A. SQL үш мәнді логикасында NULL = NULL нәтижесі UNKNOWN болады. NULL мәнін тексеру үшін IS NULL қолданылады.

- A) UNKNOWN
- B) TRUE
- C) FALSE
- D) ERROR


## Additional answer-key cross-check

Variant 2, question 36: correct answer is A) currentIndex(). The previous key incorrectly pointed to D) setCurrentIndex(index), which changes the selection rather than returning its index.
