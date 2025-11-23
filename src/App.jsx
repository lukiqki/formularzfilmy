import './App.css'
import 'bootstrap/dist/css/bootstrap.css';
import {useState} from "react";

function App() {

    const [tytul, setTytul] = useState('');
    const [rodzaj, setRodzaj] = useState('');

    const handleClick = () => {
        console.log(`tytul: ${tytul}; rodzaj: ${rodzaj}`)
    }

  return (
    <>
      <p>Tytuł filmu</p>
        <input type={'text'}
               value={tytul}
               onChange={e => setTytul(e.target.value)}></input>
        <p>Rodziaj</p>

        <select
                onChange={e => setRodzaj(e.target.value)}>
            <option value=""></option>
            <option value="1">Komedia</option>
            <option value="2">Obyczajowy</option>
            <option value="3">Sensacyjny</option>
            <option value="4">Horror</option>
        </select>

        <button type='submit'
                className='btn btn-primary'
                onClick={handleClick}
                >Dodaj</button>
    </>
  )
}

export default App
