export const renderAnimatedText = (text: string, isVisible: boolean) => {
  return text.split("").map((char, index) => (
    <span
      key={index}
      className={`inline-block transition-colors duration-300 ease-out ${
        isVisible ? "text-black" : "text-gray-400"
      }`}
      style={{
        transitionDelay: isVisible
          ? `${index * 50}ms`
          : `${(text.length - index) * 30}ms`,
      }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};
