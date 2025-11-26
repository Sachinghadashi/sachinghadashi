import "./../App.css";

export default function Footer() {
  return (
    <div className="footer">
      © {new Date().getFullYear()} <span>Sachin Ghadashi</span> | All Rights Reserved
    </div>
  );
}
