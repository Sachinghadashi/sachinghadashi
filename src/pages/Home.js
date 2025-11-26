import sachin from "../assets/sachin.jpg";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <img src={sachin} className="photo" />
      <h1>Hi, I'm <span>Sachin Ghadashi</span></h1>
      <h2>Software Developer</h2>
      <p>
  I am a passionate Software Developer with a strong interest in building modern and
  user-friendly websites and mobile applications.<br></br> I enjoy turning ideas into high-quality
  digital solutions.
</p>

      <a href="Sachin_Prabhakar_Ghadashi_DataAnalyst.pdf" className="btn">Download Resume</a>
    </div>
  );
}
