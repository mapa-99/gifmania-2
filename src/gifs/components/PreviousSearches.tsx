interface Props {
  previous: string[];
  onLabelClick: (label: string) => void;
}

const PreviousSearches = ({ previous, onLabelClick }: Props) => {
  return (
    <div className="previous-searches">
      <h2>Busquedas recientes</h2>
      <ul className="previous-searches-list">
        {previous.map((prev) => (
          <li key={prev} onClick={() => onLabelClick(prev)}>
            {prev}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PreviousSearches;
