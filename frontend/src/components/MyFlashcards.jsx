import { useEffect, useState } from "react";
import { Link, Outlet, useOutletContext } from "react-router";

export default function MyFlashcards() {
  const [collections, setCollections] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { userId } = useOutletContext();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const res = await fetch("http://localhost:8080/collections/" + userId);
      const json = await res.json();
      if (res.ok) {
        setCollections(json.collections);
      } else {
        setError(json.message);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  if (!collections) return null;
  if (collections.length === 0)
    return (
      <span>
        You haven't yet created a flashcard set. Do it{" "}
        <Link to={"/create"}>Here</Link>{" "}
      </span>
    );
  return (
    <>
      <h2>Your flashcard sets</h2>
      <div className="flash-content">
        <Outlet context={{ collections, loading, error }} />
      </div>
    </>
  );
}
