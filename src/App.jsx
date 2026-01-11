import React, {useState} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const CatFactSearch = () => {
    const [fact, setFact] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const searchFact = async () => {
        setLoading(true);
        setError(null);
        setFact('');

        const url = `https://catfact.ninja/fact`;

        try {
            const res = await fetch(url);
            if (!res.ok) {
                throw new Error(`Error: ${res.status} ${res.statusText}`);
            }
            const data = await res.json();
            if (data.fact.length > 0) {
                setFact(data.fact);
            } else {
                setError('Fact didn\'t finded');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`
        body {
          background-color: #121212;
          font-family: Arial, sans-serif;
          color: #ffffff;
          text-align: center;
          padding: 2rem;
        }
        button {
          padding: 0.5rem;
          margin: 0.5rem;
          border-radius: 5px;
          border: none;
        }
        button {
          background-color: #1db954;
          color: #ffffff;
          cursor: pointer;
        }
        button:hover {
          background-color: #1ed760;
        }
        
      `}</style>
            <p className=" fs-1">Interesting cat facts</p>
            <div className="fs-5">
                {loading && <p>Finding...</p>}
                {error && <p>{error}</p>}
                {fact && <p>{fact}</p>}
            </div>
            <button className onClick={searchFact}>Find fact</button>
        </>
    );
};

export default CatFactSearch;