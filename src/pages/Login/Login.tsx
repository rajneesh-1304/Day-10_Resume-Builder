import LoginForm from '../../components/Login/LoginForm'
import './login.css';

const Login = () => {
  return (
    <div className='login_container'>
      <div className='login_form'>
        <h1 className='login_heading'>Welcome to Resume Builder Application</h1>
        <div>
          <LoginForm/>
        </div>
      
      </div>
    </div>
  )
}

export default Login
