import * as React from "react";
import type { Mode } from "../type";
interface HomePageProps {
  selectMode: (length: number, allowDuplicate: boolean) => void;
}
export const HomePage: React.FC<HomePageProps> = (props: HomePageProps) => {
  const availableModes: Mode[] = [{
    length: 4,
    allowDuplicate: true
  }, {
    length: 4,
    allowDuplicate: false
  }, {
    length: 5,
    allowDuplicate: true
  }, {
    length: 5,
    allowDuplicate: false
  }, {
    length: 6,
    allowDuplicate: true
  }, {
    length: 6,
    allowDuplicate: false
  }]

  return (
    <>
      {availableModes.map((mode) => (
        <button className="modeBtn" key={mode.length} onClick={() => props.selectMode(mode.length, mode.allowDuplicate)}>
          {mode.length} หลัก {mode.allowDuplicate ? "(เลขซ้ำ)" : "(เลขไม่ซ้ำ)"}
        </button>
      ))}
    </>
  );
};
