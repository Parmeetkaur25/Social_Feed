import "../styles/sidebar.css";

function TrendingAnalytics() {
  return (
    <div className="analytics-card">
      <h2>🔥 Trending Analytics</h2>

      <div className="analytics-item">
        <span>React</span>
        <strong>2.4K Posts</strong>
      </div>

      <div className="analytics-item">
        <span>JavaScript</span>
        <strong>1.8K Posts</strong>
      </div>

      <div className="analytics-item">
        <span>Frontend</span>
        <strong>950 Posts</strong>
      </div>

      <div className="analytics-item">
        <span>React Query</span>
        <strong>670 Posts</strong>
      </div>

      <div className="analytics-item">
        <span>React Router</span>
        <strong>520 Posts</strong>
      </div>
    </div>
  );
}

export default TrendingAnalytics;