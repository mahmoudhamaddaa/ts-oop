## UML Class Diagram

```mermaid
classDiagram
    class User {
        +id: number
        +name: string
        +email: string
        -password: string
        +phone: string
        #_age: number
        -notebooks: NoteBook[]
        +age: number
        +checkPassword(input: string) boolean
        +addNotebook(notebook: NoteBook) void
        +removeNotebook(notebookId: number) void
        +getNotebooks() NoteBook[]
        +displayInfo() void
    }
    class Admin {
        +displayInfo() void
        +manageNotes(notebook: NoteBook, noteId: number) void
    }
    class Note {
        +id: number
        +title: string
        +content: string
        +author: User
        +userId: number
        +preview(length: number) string
    }
    class NoteBook {
        +id: number
        +title: string
        -notes: Note[]
        -nextNoteId: number
        +addNote(title, content, author) Note
        +removeNote(noteId: number) void
        +getNotes() Note[]
    }
    class Storage~T~ {
        -items: T[]
        +addItem(item: T) void
        +removeItem(item: T) void
        +getAllItems() T[]
    }
    User <|-- Admin : Inheritance
    NoteBook "1" *-- "0..*" Note : Composition
    User "1" o-- "0..*" NoteBook : Aggregation
    Note "0..*" --> "1" User : Association (author)
```

## Relationships

- **Inheritance**: Admin extends User
- **Composition**: NoteBook creates and owns its Notes
- **Aggregation**: User has NoteBooks (they exist independently)
- **Association**: each Note has an author (User)
