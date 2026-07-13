import { useState, useTransition } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [text, setText] = useState('');
  const [results, setResults] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    setText(e.target.value);

    startTransition(() => {
      setResults(e.target.value);
    });
  }

  return (
    <>
      <section className="container my-2">
        <form>
          <div className="form-group">
            <input value={text} onChange={handleChange} className="form-control"/>
          </div>
        </form>

        <hr/>

        {isPending ? (<p>Loading...</p>) : (<p>Search results for {results}</p>)}
      </section>
    </>
  )
}

export default App
