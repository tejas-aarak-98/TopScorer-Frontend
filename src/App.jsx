import './App.css'
import Home from './Components/Home/Home';
import Login from './Components/Login/Login';
import Exam from './Components/Exam/Exam';
import { Routes,Route } from 'react-router-dom';
import NotFound from './Components/NotFound/NotFound';
import SignIn from './Components/SignIn/SignIn';
import ProtectedRoute from './Components/protectedRoute';
import Leaderboard from './Components/Leaderboard';

const App = () => {
  return (
    <div>

      <Routes>

        <Route path='/' element = {<ProtectedRoute Component={Home}/>}></Route>

        <Route path='/login' element = {<Login/>}></Route>

        <Route path='/sign-in' element = {<SignIn/>} ></Route>

        <Route path='/exam' element = {<ProtectedRoute Component={Exam}/>}></Route>

        <Route path='/*' element = {<NotFound/>}></Route>

        <Route path='/leaderboard' element = {<Leaderboard/>}></Route>

      </Routes>
    
    </div>
  )
}

export default App;


