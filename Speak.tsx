import { ReactNode } from "react";
import { useSpeech } from "../context/SpeechContext";

type Props = {
  text: string;
  children: ReactNode;
  className?: string;
};

const Speak = ({ text, children, className }: Props) => {
  const { speak } = useSpeech();

  return (
    <div className={className} onClick={() => speak(text)} role="button">
      {children}
    </div>
  );
};

export default Speak;