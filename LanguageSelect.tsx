import { useSpeech } from "../context/SpeechContext";

type Props = {
  onContinue: () => void;
};

const LanguageSelect = ({ onContinue }: Props) => {
  const { setLanguage, speak } = useSpeech();

  const choose = (lang: string, msg: string) => {
    setLanguage(lang);
    speak(msg);
    setTimeout(onContinue, 1200);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-2xl font-bold">Choose Language</h1>

      <button className="px-6 py-4 bg-green-600 text-white rounded-xl text-xl"
        onClick={() => choose("te-IN", "మీరు తెలుగు ఎంచుకున్నారు")}>
        తెలుగు
      </button>

      <button className="px-6 py-4 bg-blue-600 text-white rounded-xl text-xl"
        onClick={() => choose("hi-IN", "आपने हिंदी चुनी है")}>
        हिंदी
      </button>

      <button className="px-6 py-4 bg-gray-800 text-white rounded-xl text-xl"
        onClick={() => choose("en-IN", "You selected English")}>
        English
      </button>
    </div>
  );
};

export default LanguageSelect;