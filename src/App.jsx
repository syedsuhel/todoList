import './App.css'
import Todo from './components/Todo'

function App() {


  return (
    <div className='container-fluid'>
      <div className='row'>
        <div className='col-xl-12 d-flex align-items-center justify-content-center vw-100 vh-100'>
          <div className='bg-secondary w-50 h-auto d-flex align-items-center justify-content-center p-5'>
            <Todo />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
