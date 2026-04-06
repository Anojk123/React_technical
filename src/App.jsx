
function App() {
  return (
    <>
      <NetflixSeries /><br />
      <NetflixSeries /><br />
      <NetflixSeries /><br />
      <NetflixSeries /><br />

    </>
  );
}

export default App

const NetflixSeries = () => {
  const name = "Queen of Tears";
  const rating = "6.2";
  const summary = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus atque mollitia nulla delectus reiciendis! Iusto blanditiis quas dolorum exercitationem enim!"
  return (
    <div>
      <div>
        <img src="qot.jpg" alt="" width="40%" height="40%" />
      </div>
      <h2>Name:{name} </h2>
      <h3>Rating:{rating}</h3>
      <p>Summary:{summary}</p>
      {/* <button>Watch Now</button>  */}
      <button>{age>=18 ? "Watch Now" : "Not available"}</button> 
      
    </div>
  );
}
