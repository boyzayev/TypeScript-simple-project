interface MainButtonProps {
  text?: string;
  bg?: string;
  borderBg?: string;
  textColor?: string;
  hoverBg?: string;
  hoverText?: string;
  onClick?: () => void;
}

export default function MainButton({
  text = "Login",
  bg = "#ffffff",
  borderBg = "#cccccc",
  textColor = "#333333",
  hoverBg = "#2B788B",
  hoverText = "#ffffff",
  onClick,
}: MainButtonProps) {
  return (
    <button
      className="px-6 py-2 rounded-full font-bold transition-all duration-300"
      style={{
        backgroundColor: bg,
        border: `1px solid ${borderBg}`,
        color: textColor,
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        (e.target as HTMLButtonElement).style.backgroundColor = hoverBg;
        (e.target as HTMLButtonElement).style.color = hoverText;
      }}
      onMouseLeave={(e) => {
        (e.target as HTMLButtonElement).style.backgroundColor = bg;
        (e.target as HTMLButtonElement).style.color = textColor;
      }}
    >
      {text}
    </button>
  );
}
