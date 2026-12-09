function Level1Form() {
  return (
    <>
      <h2>{data.vormen.nominativus.ev}</h2>
      <form
        className="grid grid-cols-2"
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        {Object.keys(data.vormen).map((vorm) => (
          <>
            {vorm}
            <input type="text" className="border-2" />
            {answered && correct ? (
              <div className="inline-block">correct</div>
            ) : answered ? (
              <div className="inline-block">fout</div>
            ) : (
              <></>
            )}
            {answered && correct ? (
              <div className="inline-block">correct</div>
            ) : answered ? (
              <div className="inline-block">fout</div>
            ) : (
              <></>
            )}
            <br />
          </>
        ))}
        <button type="submit" className="border-2 rounded-xl px-4">
          submit
        </button>
      </form>
    </>
  );
}

export default Level1Form;
