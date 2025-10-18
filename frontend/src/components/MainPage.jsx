import { useRef, useState } from "react";
import CardsList from "./CardsList";
import { useOutletContext } from "react-router";

export default function MainPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userInput, setUserInput] = useState("");
  const [cards, setCards] = useState([]);
  const btnRef = useRef(null);
  const { userId } = useOutletContext();
  const [name, setName] = useState("");

  const generate = async () => {
    if (userInput !== "") {
      setLoading(true);
      const res = await fetch("http://localhost:8080/generate", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ userPrompt: userInput }),
      });
      const json = await res.json();
      if (res.ok) {
        setCards(json);
      } else {
        setError(json.message);
      }
      setLoading(false);
    }
  };
  const saveCards = async (e) => {
    if (cards.length !== 0) {
      setLoading(true);
      const res = await fetch("http://localhost:8080/save", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ groupName: name, userId, cards }),
      });
      const json = await res.json();
      if (res.ok) {
        e.target.value = "Saved";
        btnRef.current.disabled = true;
      } else {
        console.log(json.message);
        setError(json.message);
      }
      setLoading(false);
    }
  };
  return (
    <div className="userContent">
      {cards.length > 0 ? (
        <div className="header">
          <label htmlFor="name">
            <h3>Group Name</h3>
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
      ) : (
        <h3>Paste your text paragraph (max 200 words)</h3>
      )}
      <div className="content">
        {cards.length === 0 && !error ? (
          <textarea
            name="text"
            id="text"
            maxLength={200}
            value={loading ? "Generating Flashcards..." : userInput}
            onChange={(e) => setUserInput(e.target.value)}
          ></textarea>
        ) : !cards && error ? (
          error
        ) : (
          <CardsList cards={cards} />
        )}
      </div>
      <div className="btns">
        <button type="button" onClick={generate} disabled={loading}>
          {cards.length === 0 ? "Generate flashcards" : "Re-generate"}
        </button>
        {cards && (
          <button
            type="button"
            onClick={saveCards}
            ref={btnRef}
            disabled={cards.length === 0 || name === ""}
          >
            Save cards
          </button>
        )}
      </div>
    </div>
  );
}
