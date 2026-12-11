import { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  function addNote(event) {
    event.preventDefault();

    if (!text.trim()) return;

    const newNote = {
      id: crypto.randomUUID(),
      text: text,
    };

    setNotes([...notes, newNote]);
    setText("");
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  return (
    <div className="container">
      <header>
        <h1>Notes App v1.1</h1>

        <nav>
          <button onClick={() => setPage("home")}>
            Startsida
          </button>

          <button onClick={() => setPage("about")}>
            Om appen
          </button>
        </nav>
      </header>

      {page === "home" && (
        <main>
          <section>
            <h2>Skapa anteckning</h2>

            <form onSubmit={addNote}>
              <textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Skriv din anteckning..."
                required
              />

              <button type="submit">Lägg till</button>
            </form>
          </section>

          <section>
            <h2>Mina anteckningar</h2>

            {notes.length === 0 && (
              <p>Inga anteckningar ännu.</p>
            )}

            {notes.map((note) => (
              <div className="note" key={note.id}>
                <p>{note.text}</p>

                <button
                  className="delete-button"
                  onClick={() => deleteNote(note.id)}
                >
                  Ta bort
                </button>
              </div>
            ))}
          </section>
        </main>
      )}

      {page === "about" && (
        <main>
          <section>
            <h2>Om applikationen</h2>
            <p>
              Notes App är en enkel webbapplikation där
              användaren kan skapa och ta bort anteckningar.
            </p>
            <p>
              Applikationen är byggd med React och Vite.
            </p>
          </section>
        </main>
      )}
    </div>
  );
}