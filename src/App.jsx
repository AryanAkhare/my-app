function App() {
  const name = "Aryan";
  const age = 22;
  const isStudent = true;
  const hasFees = true;
  const city = "Mumbai";
  const marks = 45;

  return (
    <>
      <h2>{name.toUpperCase()}</h2>
      <p>{age}</p>
      {isStudent ? (
        <p>Currently Studying</p>
      ) : (
        <p>Working Professional</p>
      )}
      {hasFees && <button>Pay Fees</button>}
      <p>Hello {name} from {city}.</p>
      {marks > 40 && <p>Pass</p>}
    </>
  );
}

export default App;
