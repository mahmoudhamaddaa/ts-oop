export {};

//1. Base Class: User
class User {
  protected _age!: number;

  private notebooks: NoteBook[] = [];

  constructor(
    public readonly id: number,
    public name: string,
    public email: string,
    private password: string,
    public phone: string,
    age: number,
  ) {
    this.age = age;
  }

  get age(): number {
    return this._age;
  }

  set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error("Age must be between 18 and 60");
    }
    this._age = value;
  }

  checkPassword(input: string): boolean {
    return this.password === input;
  }

  addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  removeNotebook(notebookId: number): void {
    this.notebooks = this.notebooks.filter(
      (notebook) => notebook.id !== notebookId,
    );
  }

  getNotebooks(): NoteBook[] {
    return this.notebooks;
  }

  displayInfo(): void {
    console.log(
      `Id: ${this.id} | Name: ${this.name} | Email: ${this.email} | Phone: ${this.phone} | Age: ${this.age}`,
    );
  }
}

//2. Inheritance: Admin
class Admin extends User {
  displayInfo(): void {
    console.log("[ADMIN]");
    super.displayInfo();
  }
  manageNotes(notebook: NoteBook, noteId: number): void {
    console.log(`Admin ${this.name} is managing notes in "${notebook.title}"`);
    notebook.removeNote(noteId);
  }
}

//3. Note (Association with User)
class Note {
  constructor(
    public readonly id: number,
    public title: string,
    public content: string,
    public readonly author: User,
  ) {}

  get userId(): number {
    return this.author.id;
  }

  preview(length: number = 20): string {
    return this.content.length > length
      ? this.content.substring(0, length) + "..."
      : this.content;
  }
}

//4. Composition: NoteBook & Notes
class NoteBook {
  private notes: Note[] = [];
  private nextNoteId: number = 1;

  constructor(
    public readonly id: number,
    public title: string,
  ) {}

  addNote(title: string, content: string, author: User): Note {
    const note = new Note(this.nextNoteId++, title, content, author);
    this.notes.push(note);
    return note;
  }

  removeNote(noteId: number): void {
    this.notes = this.notes.filter((n) => n.id !== noteId);
  }

  getNotes(): Note[] {
    return [...this.notes];
  }
}

//7. Generics: Storage<T>
class Storage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): void {
    this.items = this.items.filter((i) => i !== item);
  }

  getAllItems(): T[] {
    return this.items;
  }
}

const user1 = new User(
  1,
  "Mahmoud",
  "mahmoud@gmail.com",
  "mahmoud123",
  "01000000000",
  25,
);
const admin1 = new Admin(
  2,
  "uwu",
  "uwu@gmail.com",
  "uwu12345",
  "01111111111",
  40,
);

user1.displayInfo();
admin1.displayInfo();

const notebook = new NoteBook(1, "Work Notebook");
user1.addNotebook(notebook);

const note1 = notebook.addNote(
  "Meeting",
  "Discuss the inventory report with the manager tomorrow",
  user1,
);
notebook.addNote("Todo", "Buy labels", user1);

console.log(note1.preview());
console.log(notebook.getNotes().length);

admin1.manageNotes(notebook, 2);
console.log(notebook.getNotes().length);

const userStorage = new Storage<User>();
userStorage.addItem(user1);
userStorage.addItem(admin1);
console.log(userStorage.getAllItems().length);

const numberStorage = new Storage<number>();
numberStorage.addItem(10);
numberStorage.addItem(20);
numberStorage.removeItem(10);
console.log(numberStorage.getAllItems());
