const LoadingHandler = ({ children, loading, error }) => {
  if (loading) {
    return <p>Loading Please Wait</p>;
  } else if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  } else {
    return <div>{children}</div>;
  }
};
export default LoadingHandler;
