 import './App.css'
 import table from './table'
 import(BrowserRouter,Route,Routes) from 'react-router-dom'

 function App() {
  const[count, setCount] = useState (0)

  return (
        <Routes>
        <Route path="/" element={Table/>} />
        </Routes>
  )
 }

 export default App