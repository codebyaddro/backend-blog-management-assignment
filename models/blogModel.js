let blogs = [];
let id = 1;

class Blog {
    constructor(title, content, author) {
        this.id = id++;
        this.title = title;
        this.content = content;
        this.author = author;
    }
}

module.exports = { Blog, blogs };
