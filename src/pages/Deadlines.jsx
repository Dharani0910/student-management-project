function Deadlines() {
  return (
    <>
      <div className="topbar">
        <div>
          <h1>Project Deadlines</h1>
          <p>FSAD-PS39 — Online Platform for Student Projects</p>
        </div>
        <div className="bell">🔔</div>
      </div>

      <div className="content-area">
        <div className="deadlines-grid">

          {/* LEFT SIDE — TIMELINE */}
          <div className="card">
            <h3>All Deadlines</h3>

            <div className="timeline-item">
              <div className="circle red">1</div>
              <div>
                <div className="timeline-top">
                  <h4>Problem Statement Submission</h4>
                  <span className="badge high">high</span>
                  <span className="days-text">2d</span>
                </div>
                <p className="date-text">2026-02-25 · FSAD-PS39</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="circle orange">2</div>
              <div>
                <div className="timeline-top">
                  <h4>System Design Document</h4>
                  <span className="badge high">high</span>
                  <span className="days-text">10d</span>
                </div>
                <p className="date-text">2026-03-05 · FSAD-PS39</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="circle yellow">3</div>
              <div>
                <div className="timeline-top">
                  <h4>Frontend Prototype</h4>
                  <span className="badge medium">medium</span>
                  <span className="days-text">25d</span>
                </div>
                <p className="date-text">2026-03-20 · FSAD-PS39</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="circle navy">4</div>
              <div>
                <div className="timeline-top">
                  <h4>Mid-term Evaluation</h4>
                  <span className="badge high">high</span>
                  <span className="days-text">33d</span>
                </div>
                <p className="date-text">2026-03-28 · FSAD-PS39</p>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE — PROGRESS + MILESTONES */}
          <div className="card">

            <h3>Phase Completion</h3>

            <div className="progress-item">
              <div className="progress-header">
                <span>Problem Statement</span>
                <span>100%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "100%" }}></div>
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-header">
                <span>System Design</span>
                <span>60%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "60%" }}></div>
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-header">
                <span>Frontend</span>
                <span>30%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "30%" }}></div>
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-header">
                <span>Backend</span>
                <span>10%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "10%" }}></div>
              </div>
            </div>

            <h4 className="milestone-heading">Upcoming Milestones</h4>

            <div className="milestone">
              <span>Problem Statement Submission</span>
              <span>02-25</span>
            </div>

            <div className="milestone">
              <span>System Design Document</span>
              <span>03-05</span>
            </div>

            <div className="milestone">
              <span>Frontend Prototype</span>
              <span>03-20</span>
            </div>

            <div className="milestone">
              <span>Mid-term Evaluation</span>
              <span>03-28</span>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Deadlines;