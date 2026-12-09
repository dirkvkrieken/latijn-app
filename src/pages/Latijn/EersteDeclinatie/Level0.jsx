import data from "../../../data/eerstedeclinatie.json";
import { Fragment } from "react";
import Level1Form from "../../../components/Latijn/Level1Form";
import { useState } from "react";

function Level1() {
  console.log("level 1 loaded");
  let i = 0;
  // let currentVorm = Object.entries(data.vormen)[i];
  const [started, setStarted] = useState(true);
  const [antwoord, setAntwoord] = useState("");
  const [correct, setCorrect] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [answerFeedback, setAnswerFeedback] = useState({});
  function startLevel1() {
    setStarted(true);
  }
  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const status = {};

    formData.forEach((value, key) => {
      if (data.vormen[key].ev === value) {
        status[key] = true;
        console.log("correct answer");
      } else {
        status[key] = false;
        console.log("incorrect answer");
      }
    })
    setAnswerFeedback(status);
  }

  return (
    <>
      <div>
        <h2 className="px-5 py-2 text-xl">Eerste Declinatie</h2>
        {!started ? (
          <>
            <table className=" border-collapse">
              <thead>
                <tr className="border-b">
                  <th></th>
                  <th>Enkelvoud</th>
                  <th>Meervoud</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(data.vormen).map(([vormnaam, vorm]) => (
                  <tr className="" key={vormnaam}>
                    <td>{vormnaam}</td>
                    <td className="border-l p-2">{vorm.ev}</td>
                    <td>{vorm.mv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={startLevel1}
              className="border-2 rounded-2xl p-2 hover:cursor-pointer"
            >
              start
            </button>
          </>
        ) : (
          <>
            <h2 className="px-5 py-2">{data.vormen.nominativus.ev}</h2>
            <form
              className="px-5 pb-5"
              onSubmit={(e) => {
                handleSubmit(e);
              }}
            >
              {Object.keys(data.vormen).map((vorm) => (
                <div className="flex justify-between py-0.5" key={vorm}>
                  <div className="self-center flex-1">
                  {vorm}
                  </div>
                  <input type="text" name={vorm} className={`border-1 rounded-md flex-1 px-2 ${
                    Object.keys(answerFeedback).length === 0 
                      ? ""
                      : answerFeedback[vorm]
                        ? "border-green-500"
                        : "border-red-500"
                    }`} />
                </div>
              ))}
              <button type="submit" className="border-2 rounded-xl p-2 mt-4 m-auto block">
               check antwoorden 
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
}

export default Level1;
