const Shimmer = () => {
  return (
    <div className="shimmer-container">
      {[...Array(8)].map((_, index) => (
        <div key={index} className="shimmer-card"></div>
      ))}
    </div>
  );
};

export default Shimmer;
