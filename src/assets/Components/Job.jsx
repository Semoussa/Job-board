const Job = ({ className, title, contractType, country, city }) => {
  return (
    <div className={className}>
      <h2>{title}</h2>
      <div>
        <span>{contractType}&nbsp;&ndash;&nbsp;</span>
        <span>{country}&nbsp;&ndash;&nbsp;</span>
        <span>{city}</span>
      </div>
    </div>
  );
};

export default Job;
