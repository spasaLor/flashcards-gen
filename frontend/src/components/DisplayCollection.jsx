import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import CardsList from "./CardsList";
import { FaArrowLeft } from "react-icons/fa";
import useGetData from "../hooks/useGetData";

export default function DisplayCollection() {
  const { collectionId } = useParams();
  const [cards, setCards] = useState(null);
  const [name, setName] = useState(null);

  const [data, loading, error] = useGetData(
    "http://localhost:8080/cards/",
    collectionId
  );
  useEffect(() => {
    if (data) {
      setCards(data.cards);
      setName(data.groupName);
    }
  }, [data]);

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
        {loading && <span>Loading cards...</span>}
        {error && <span>Error: {error}</span>}
        <CardsList cards={cards} />
      </div>
    </>
  );
}
