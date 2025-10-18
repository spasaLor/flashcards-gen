import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import CardsList from "./CardsList";
import { FaArrowLeft } from "react-icons/fa";

export default function DisplayCollection() {
  const { collectionId } = useParams();
  const [cards, setCards] = useState(null);
  const [name, setName] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const res = await fetch("http://localhost:8080/cards/" + collectionId);
      const json = await res.json();
      if (res.ok) {
        setCards(json.cards);
        setName(json.groupName);
      } else {
        setError(json.message);
      }
      setLoading(false);
    };
    fetchData();
  }, []);
  if (!cards) return null;
  return (
    <>
      <div className="top">
        <Link to={"../all"}>
          <h2>
            <FaArrowLeft /> All
          </h2>
        </Link>
        <h2>{name} Flashcards</h2>
      </div>
      <div className="content">
        <CardsList cards={cards} />
      </div>
    </>
  );
}
