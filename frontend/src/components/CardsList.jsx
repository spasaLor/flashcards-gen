import ReactFlipCard from "reactjs-flip-card";
import "../App.css";

export default function CardsList({ cards }) {
  return (
    <div className="list-container">
      {cards.map((item) => (
        <ReactFlipCard
          flipCardCss="card"
          containerCss="card-container"
          frontCss="front"
          backCss="front"
          frontComponent={
            <>
              <span>{item.question}</span> <b>&#8618;</b>
            </>
          }
          backComponent={<span>{item.answer}</span>}
          flipTrigger="onClick"
          key={item.id}
        />
      ))}
    </div>
  );
}
