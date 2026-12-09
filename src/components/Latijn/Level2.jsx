  // dit is de code om een random naamval en getal te krijgen
  // function getRandomNaamvalEnGetal() {
  //   console.log(
  //     Object.entries(data.vormen)[
  //       Math.floor(Math.random() * Object.values(data.vormen).length)
  //     ],
  //   );
  //   const random = Math.floor(Math.random(data.vormen));
  //   hier verder
  //   console.log(data.vormen[random]);
  // }
function Level2({declinatie}) {
    return (
        <>
        Level 2 - {declinatie === 2 ? ("Tweede declinatie") : null}

        </>
    )
}
  
  export default Level2;