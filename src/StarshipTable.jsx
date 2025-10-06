import React, { useState, useEffect } from "react";
import axios from "axios";

const StarshipTable = () => {
  const [starships, setStarships] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async (url = "https://swapi.dev/api/starships/") => {
    setLoading(true);
    try {
      const response = await axios.get(url);
      setStarships(response.data.results);
      setNextPage(response.data.next);
      setPrevPage(response.data.previous);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleNext = () => {
    if (nextPage) fetchData(nextPage);
  };

  const handlePrev = () => {
    if (prevPage) fetchData(prevPage);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Starship List</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table border="1" cellPadding="10" cellSpacing="0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Model</th>
                <th>Manufacturer</th>
                <th>Crew</th>
                <th>Passengers</th>
                <th>Starship Class</th>
              </tr>
            </thead>
            <tbody>
              {starships.map((ship) => (
                <tr key={ship.url}>
                  <td>{ship.name}</td>
                  <td>{ship.model}</td>
                  <td>{ship.manufacturer}</td>
                  <td>{ship.crew}</td>
                  <td>{ship.passengers}</td>
                  <td>{ship.starship_class}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: "20px" }}>
            <button onClick={handlePrev} disabled={!prevPage}>
              Previous
            </button>
            <button onClick={handleNext} disabled={!nextPage} style={{ marginLeft: "10px" }}>
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default StarshipTable;
