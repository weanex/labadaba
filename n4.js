// Таблица с id="age-table"
let ageTable = document.getElementById('age-table');

// Все label внутри таблицы
let labels = ageTable.querySelectorAll('label');

// Первый td в таблице (со словом «Age»)
let firstTd = ageTable.querySelector('td');

// Форма с name="search"
let searchForm = document.querySelector('form[name="search"]');

// Первый input в  форме
let firstInput = searchForm.querySelector('input');

// Последний input в этой форме
let inputs = searchForm.querySelectorAll('input');
let lastInput = inputs[inputs.length - 1];