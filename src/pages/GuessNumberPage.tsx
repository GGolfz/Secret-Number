import { useEffect, useState } from "react";
import type { GuessHistory } from "../type";

interface GuessPageProps {
  numberLength: number;
  allowDuplicate: boolean;
}

export const GuessNumberPage: React.FC<GuessPageProps> = (
  props: GuessPageProps
) => {
  const [history, setHistory] = useState<GuessHistory[]>([]);
  const [guessNumber, setGuessNumber] = useState<string>("");
  const [targetNumber, setTargetNumber] = useState<string>("");

  const generateTargetNumber = (length: number): string => {
    let digits = "0123456789".split("");
    let target = "";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * digits.length);
      target += digits[index];
      if (!props.allowDuplicate) {
        digits.splice(index, 1);
      }
    }
    return target;
  };
  useEffect(() => {
    setTargetNumber(generateTargetNumber(props.numberLength));
  }, [props.numberLength]);

  const handleChangeGuess = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!/^\d*$/.test(event.target.value)) return;
    setGuessNumber(event.target.value);
  };

  const validateGuess = (): boolean => {
    if (guessNumber.length !== props.numberLength) {
      alert(`Please enter ${props.numberLength} digits`);
      return false;
    }
    if (history.find((entry) => entry.guess === guessNumber)) {
      alert("You have already guessed this number");
      return false;
    }
    if (
      !props.allowDuplicate &&
      new Set(guessNumber).size !== guessNumber.length
    ) {
      alert("Duplicate digits are not allowed");
      return false;
    }
    return true;
  };

  const handleGuess = () => {
    if (!validateGuess()) return;
    if (guessNumber === targetNumber) {
      alert("Congratulations! You guessed the correct number!");
      setHistory([
        {
          guess: guessNumber,
          correctPosition: 4,
          correctDigit: 0,
        },
        ...history,
      ]);
      setGuessNumber("");
      return;
    }
    const correctPosition = guessNumber
      .split("")
      .filter((digit, index) => digit === targetNumber[index]).length;
    const correctDigit =
      guessNumber.split("").filter((digit) => targetNumber.includes(digit))
        .length - correctPosition;

    setHistory([
      {
        guess: guessNumber,
        correctPosition,
        correctDigit,
      },
      ...history,
    ]);
    setGuessNumber("");
  };
  return (
    <>
      <div className="guessContainer">
        <input
          type="tel"
          maxLength={props.numberLength}
          onChange={handleChangeGuess}
        />
        <button onClick={handleGuess}>Guess</button>
      </div>
      {history.length > 0 && (
        <table className="historyTable">
          <thead>
            <tr>
              <th>#</th>
              <th>Guess</th>
              <th>Correct Position</th>
              <th>Correct Digit</th>
            </tr>
          </thead>
          <tbody>
            {history.map((entry, index) => (
              <tr key={index}>
                <td>{history.length - index}</td>
                <td>{entry.guess}</td>
                <td>{entry.correctPosition}</td>
                <td>{entry.correctDigit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
};
