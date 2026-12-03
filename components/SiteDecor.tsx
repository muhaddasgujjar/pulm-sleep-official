/** Sky background decoration shared by every inner page (ported from the design). */
export function SiteDecor() {
  return (
    <>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(40% 22% at 10% 8%,rgba(255,255,255,.6),transparent 70%),radial-gradient(35% 18% at 92% 30%,rgba(255,255,255,.5),transparent 70%),radial-gradient(40% 20% at 20% 70%,rgba(255,255,255,.45),transparent 70%),linear-gradient(180deg,rgba(255,255,255,0) 80%,rgba(244,249,253,.9) 100%)" }} />
      <svg aria-hidden="true" width="1440" height="700" viewBox="0 0 1440 700" style={{ position: "absolute", left: "0", top: "0" }}>
        <path d="M300 90C620 20 1000 50 1330 170" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
        <g fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2">
          <polygon points="52,300 92,278 132,300 132,346 92,368 52,346" />
          <polygon points="-8,336 32,314 72,336 72,382 32,404 -8,382" />
        </g>
      </svg>
      <div aria-hidden="true" className="drift" style={{ position: "absolute", left: "70px", top: "210px", width: "120px", height: "120px", borderRadius: "50%", background: "radial-gradient(circle,rgba(255,255,255,.95),rgba(255,255,255,0) 70%)" }} />
      <div aria-hidden="true" className="drift" style={{ position: "absolute", left: "1240px", top: "420px", width: "150px", height: "150px", borderRadius: "50%", background: "radial-gradient(circle,rgba(255,255,255,.7),rgba(255,255,255,0) 70%)", animationDelay: "-5s" }} />    </>
  );
}
