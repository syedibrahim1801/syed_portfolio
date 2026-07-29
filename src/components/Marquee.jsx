const items = [
  'Python', 'React', 'UI/UX Design', 'Flask', 'HTML & CSS',
  'JavaScript', 'Figma', 'OpenCV', 'Power BI', 'MySQL',
  'Data Analysis', 'Git & GitHub', 'YOLO', 'Pandas', 'Numpy',
  'Python', 'React', 'UI/UX Design', 'Flask', 'HTML & CSS',
  'JavaScript', 'Figma', 'OpenCV', 'Power BI', 'MySQL',
 'Git & GitHub', 'YOLO', 'Pandas', 'Numpy',
]

export default function Marquee() {
  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  )
}
