import eerstedeclinatieData from "@/data/eerstedeclinatie.json";
import tweededeclinatieData from "@/data/tweededeclinatie.json";
import { Fragment } from "react";
import { useState, useRef } from "react";

function Level1({declinatie}) {
  const inputRefs = useRef([]);
  const submitRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [answerFeedback, setAnswerFeedback] = useState({});
  let data;

  if (declinatie === 1) {
    // console.log("level 1 eerste declinatie loaded");
    data = eerstedeclinatieData;
  } else if (declinatie === 2) {
    data = tweededeclinatieData;
    // console.log("level 1 tweede declinatie loaded");
  }
  let i = 0;
  // let currentVorm = Object.entries(data.vormen)[i];
  function startLevel1() {
    setStarted(true);
  }
  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const status = {};
    formData.forEach((value, key) => {
      if (data.vormen[key].ev.slice(5) === value) {
        status[key] = true;
        console.log("correct answer");
      } else {
        status[key] = false;
        console.log("incorrect answer");
        // console.log(data.vormen[key].ev + value)
      }
    })
    setAnswerFeedback(status);
  }
  function handleKeyDown(e) {
    if (e.key !== 'Enter') return;
    // Enter op de submit-button gewoon toestaan
    if (e.target === submitRef.current) return;
    e.preventDefault();
    const currentIndex = inputRefs.current.indexOf(e.target);
    console.log(inputRefs)
    if (currentIndex === -1) return;

    if (currentIndex < inputRefs.current.length - 1) {
      inputRefs.current[currentIndex + 1]?.focus();
    } else {
      submitRef.current?.focus();
    }
  }

  return (
    <>
      <div>
        <h2 className="px-5 py-2 text-xl">{declinatie === 1 ? ("Eerste Declinatie") : ("Tweede Declinatie")}</h2>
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
              autoFocus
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
              onKeyDown={handleKeyDown}
            >
              {Object.entries(data.vormen).map(([naam, vorm], i) => (
                <div className="flex justify-between py-0.5" key={naam}>
                  <div className="self-center flex-1">
                  {naam}
                  </div>
                  <div className="flex flex-1">
                    <span className="mr-2">{vorm.ev.slice(0, 5)}</span>
                  <input 
                    type="text"
                    name={naam}
                    className={`border-1 rounded-md px-2 ${
                    Object.keys(answerFeedback).length === 0 
                      ? ""
                      : answerFeedback[naam]
                        ? "border-green-500"
                        : "border-red-500"
                    }`}
                    autoFocus={i === 0} 
                    ref={(el) => (inputRefs.current[i] = el)}

                    />
                    
                  </div>
                </div>
              ))}
              <button ref={submitRef} type="submit" className="border-2 rounded-xl p-2 mt-4 m-auto block">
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
