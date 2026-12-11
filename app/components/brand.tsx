import logo from "../assets/logo-thepa.png";

export function Brand({ home = false }: { home?: boolean }) {
  return (
    <span
      className={`thepa-logo${home ? " thepa-logo-home" : ""}`}
      role="img"
      aria-label={home ? "ThéPA Home" : "ThéPA"}
    >
      <img src={logo.src} alt="" className="thepa-logo-symbol" />
      {home && <small>home</small>}
    </span>
  );
}
