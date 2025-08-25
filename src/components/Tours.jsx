import React, { useState } from "react";
import Cards from "../components/Cards";
import data from "../data"

const Tours = () => {
  const [tours, setTours] = useState(data);  
 
  const refreshTours =() => {
     setTours(data);
  };
   if(tours.length === 0){
     return(
        <div className="text-center">
            <h2>No tours left!</h2>
        <button
          onClick={refreshTours}
          style={{
             marginTop: "1rem",
            padding: "0.6rem 1.2rem",
            backgroundColor:"#0d6efd",
            color:"#fff",
            border:"none",
            borderRadius: "9px",
            cursor:"pointer",
             fontSize: "1rem",
          }}
          >
          Refresh
        </button>
        </div>
     )
   }

  function removeTour(id) {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
  }

  return (
    <div className="d-flex flex-wrap justify-content-center">
      {tours.map((tour) => (
        <Cards
          key={tour.id}
          {...tour}          
          removeTour={removeTour} 
        />
      ))}
    </div>
  );
};

export default Tours;
