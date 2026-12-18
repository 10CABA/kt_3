const { describe, it } = require('node:test');
const assert = require('node:assert');
const { Book, EBook } = require('./scripts.js');

describe('Тестирование класса Book', () => {
    it('должен корректно создавать книгу и возвращать информацию', () => {
        const book = new Book('Мастер и Маргарита', 'Михаил Булгаков');
        assert.strictEqual(book.title, 'Мастер и Маргарита');
        assert.strictEqual(book.author, 'Михаил Булгаков');
        assert.strictEqual(book.getInfo(), 'Название книги: "Мастер и Маргарита", Автор: Михаил Булгаков');
    });

    it('должен изменять название книги методом changeTitle', () => {
        const book = new Book('Старое название', 'Автор');
        book.changeTitle('Новое название');
        assert.strictEqual(book.title, 'Новое название');
    });
});

describe('Тестирование класса EBook', () => {
    it('должен наследовать свойства Book и добавлять format', () => {
        const ebook = new EBook('1984', 'Джордж Оруэлл', 'epub');
        assert.strictEqual(ebook.title, '1984');
        assert.strictEqual(ebook.author, 'Джордж Оруэлл');
        assert.strictEqual(ebook.format, 'epub');
        assert.strictEqual(ebook.getInfo(), 'Название книги: "1984", Автор: Джордж Оруэлл');
    });

    it('должен возвращать имя файла методом getFileName', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'pdf');
        assert.strictEqual(ebook.getFileName(), 'Дюна.pdf');
    });
});
   