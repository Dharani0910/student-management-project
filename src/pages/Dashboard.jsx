function Dashboard() {
  return (
    <>
      <div className="topbar">
        <div>
          <h1>My Dashboard</h1>
          <p>FSAD-PS39 — Online Platform for Student Projects</p>
        </div>
        <div className="bell">🔔</div>
      </div>

      <div className="content-area">

        <div className="stats-row">
          <div className="stat-card">
            <h4>Overall Score</h4>
            <h2>82 <span>/100</span></h2>
          </div>

          <div className="stat-card">
            <h4>Tasks Completed</h4>
            <h2>2 <span>/8</span></h2>
          </div>

          <div className="stat-card">
            <h4>Upcoming Deadlines</h4>
            <h2>6 <span>left</span></h2>
          </div>

          <div className="stat-card">
            <h4>Feedback Received</h4>
            <h2>3 <span>reviews</span></h2>
          </div>
        </div>

        <div className="middle-row">
          <div className="large-card">
            <h3>Score Trend</h3>
          </div>

          <div className="side-card">
            <div className="deadline-header">
              <h3>Next Deadlines</h3>
              <span>View all</span>
            </div>

            <div className="deadline-box">
              <div className="days red">2<span>days</span></div>
              <div>
                <p className="title">Problem Statement Submission</p>
                <p className="date">2026-02-25</p>
              </div>
            </div>

            <div className="deadline-box">
              <div className="days">10<span>days</span></div>
              <div>
                <p className="title">System Design Document</p>
                <p className="date">2026-03-05</p>
              </div>
            </div>

            <div className="deadline-box">
              <div className="days">25<span>days</span></div>
              <div>
                <p className="title">Frontend Prototype</p>
                <p className="date">2026-03-20</p>
              </div>
            </div>

            <div className="deadline-box">
              <div className="days">33<span>days</span></div>
              <div>
                <p className="title">Mid-term Evaluation</p>
                <p className="date">2026-03-28</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}

export default Dashboard;