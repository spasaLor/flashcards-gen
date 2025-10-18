import { Link, useOutletContext } from "react-router";

export default function AllCollections() {
  const { collections, loading, error } = useOutletContext();
  return (
    <>
      {loading && <span>Loading Collections...</span>}
      {error && <span>{error}</span>}
      <div className="coll-container">
        {collections.map((item) => (
          <div className="coll-item" key={item.id}>
            <Link to={"../" + item.id}>{item.name}</Link>
          </div>
        ))}
      </div>
    </>
  );
}
