import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const bilder = ['🍖', '🐟', '🍜', '🥭'];

function ReceptKort({ recept, index }) {
  return (
    <article className="receptkort">
      <div className="bild">{bilder[index % bilder.length]}</div>
      <div className="innehall">
        <p className="kategori">{recept.kategori} · Recept {recept.id}</p>
        <h3>{recept.namn}</h3>
        <p>{recept.tid_minuter} minuter · {recept.portioner} portioner · {recept.favorit ? 'Favorit ♥' : 'Inte favorit'}</p>
        <p className="kalla">
          Källa: {recept.källa.plattform}{' · '}
          {recept.källa.länk ? <a href={recept.källa.länk} target="_blank" rel="noreferrer">Visa recept</a> : 'Ingen länk'}
        </p>
        <div className="detaljer">
          <section>
            <h4>Ingredienser</h4>
            <ul>
              {recept.ingredienser.map((ingrediens, i) => (
                <li key={i}>{ingrediens.namn} – {ingrediens.mängd} {ingrediens.enhet}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4>Gör så här</h4>
            <ol>{recept.steg.map((steg, i) => <li key={i}>{steg}</li>)}</ol>
          </section>
        </div>
        <p className="tips"><strong>Momos tips:</strong> {recept.ai_tips}</p>
      </div>
    </article>
  );
}

function App() {
  const [data, setData] = useState(null);
  const [fel, setFel] = useState('');

  // Hämta recepten från JSON-filen när sidan öppnas.
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}yumomo.json`)
      .then(svar => {
        if (!svar.ok) throw new Error('Kunde inte hämta recepten.');
        return svar.json();
      })
      .then(setData)
      .catch(error => setFel(error.message));
  }, []);

  if (fel) return <p className="meddelande">{fel}</p>;
  if (!data) return <p className="meddelande">Laddar recept...</p>;

  return (
    <>
      <header>
        <div className="sida"><h1>✿ {data.appnamn}</h1><span>React</span></div>
      </header>
      <main className="sida">
        <div className="intro">
          <h2>Kantonesiska favoriter 🍜</h2>
          <p>{data.beskrivning}</p>
        </div>
        <h2>Recept ({data.recept.length})</h2>
        <div className="receptlista">
          {data.recept.map((recept, index) => <ReceptKort key={recept.id} recept={recept} index={index} />)}
        </div>
        <section className="momo">
          <h2>AI-kocken {data.ai_kock.namn}</h2>
          <p>{data.ai_kock.funktion}</p>
          <p>Röststöd planerat: {data.ai_kock.röststöd_planerat ? 'Ja' : 'Nej'}</p>
          <small>AI-chatten är inte ansluten ännu.</small>
        </section>
      </main>
      <footer>Yumomo · Receptsamling</footer>
    </>
  );
}

createRoot(document.getElementById('app')).render(<App />);
