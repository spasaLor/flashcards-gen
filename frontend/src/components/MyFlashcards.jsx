import { useEffect, useState } from "react";
import { Link, Outlet, useOutletContext } from "react-router";
import useGetData from "../hooks/useGetData";

export default function MyFlashcards() {
  const [collections, setCollections] = useState(null);
  const { userId } = useOutletContext();

  const [coll, loading, error] = useGetData(
    "http://localhost:8080/collections/",
    userId
  );
  useEffect(() => {
    if (coll) setCollections(coll.data);
  }, [coll, setCollections]);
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
