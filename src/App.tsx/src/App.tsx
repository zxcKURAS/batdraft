import { useState } from “react”;
import “./style.css”;

export default function App() {
const [page, setPage] = useState(“Игры”);

return (
🦇 BATDRAFT
БАЛАНС
0 GRAM
  <section className="welcome">
    <span className="moon">☾</span>
    <h1>ТВОЯ УДАЧА.<br />ТВОЯ АРЕНА.</h1>
    <p>Добро пожаловать во вселенную BATDRAFT</p>
    <div className="online">● Сейчас в игре: 0 игроков</div>
  </section>
  <section className="arena-card">
    <div className="arena-title">
      <span>⚔️ АРЕНА</span>
      <span className="live">BATDRAFT</span>
    </div>
    <div className="arena">
      <div className="web web-one">✦</div>
      <div className="ball"></div>
      <div className="arena-label">⚔️ arena ⚔️</div>
    </div>
    <button className="play" onClick={() => setPage("Арена")}>
      ⚔️ ВОЙТИ НА АРЕНУ
    </button>
  </section>
  <section className="features">
    <div className="feature">
      <span>🍀</span>
      <strong>Везунчики</strong>
      <small>Самые удачные игроки</small>
    </div>
    <div className="feature">
      <span>🎁</span>
      <strong>Розыгрыши</strong>
      <small>Следи за призами</small>
    </div>
  </section>
  <nav className="navigation">
    {[
      ["🎮", "Игры"],
      ["👤", "Профиль"],
      ["🍀", "Везунчики"],
      ["🎁", "Розыгрыши"]
    ].map(([icon, name]) => (
      <button
        key={name}
        className={page === name ? "nav-item active" : "nav-item"}
        onClick={() => setPage(name)}
      >
        <span>{icon}</span>
        <small>{name}</small>
      </button>
    ))}
  </nav>
</main>

);
}
