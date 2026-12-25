const log = [
  ["TUE 09:10", "Shadow the team. Map the real workflow."],
  ["WED 14:30", "Wire the prototype to live data."],
  ["THU 17:45", "Eval set: 48 cases. Failure modes named."],
  ["FRI 11:00", "Decision: ship, fix, or stop."],
];

export function FieldCard() {
  return (
    <div className="field-wrap" aria-label="Illustrative five-day field log">
      <div className="field-card">
        <div className="field-card-top">
          <span>Field log</span>
          <span>WF-01 / 5 days</span>
        </div>
        <div className="field-status">
          <span className="pulse" aria-hidden="true" />
          <span>In production</span>
        </div>
        <div className="field-log">
          {log.map(([time, text], index) => (
            <div className="field-line" key={time}>
              <span className="field-day">{time}</span>
              <span className="field-text">{text}</span>
              <span className="field-mark" aria-hidden="true">
                {index === 3 ? "●" : "✓"}
              </span>
            </div>
          ))}
        </div>
        <div className="field-card-bottom">
          <div>
            <strong>1</strong>
            <span>workflow</span>
          </div>
          <div>
            <strong>0</strong>
            <span>slideware</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>yours</span>
          </div>
        </div>
      </div>
      <div className="field-sticker">
        <span className="field-sticker-small">First step</span>
        <span className="field-sticker-big">5-day sprint</span>
        <span className="field-sticker-small">Fixed scope · US$490</span>
      </div>
      <div className="field-note">An illustrative delivery week. Real weeks vary.</div>
    </div>
  );
}
