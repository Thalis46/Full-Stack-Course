import {FaSignInAlt, FaUser} from 'react-icons/fa'
import { useNavigate } from 'react-router'

function Homepage() {

    const navigate = useNavigate()

    const loginButton = () => {
        navigate('/login')
    }

    const registerButton = () => {
        navigate('/register')
    }

  return (
    <> 
        <section className='heading'>
            <h1>Welcome To Notebook</h1>
            <p>Start Your Own Online Notebook</p>
        </section>
        <section className='homepageButtons'>
            <div className="homepage-card">
                <h3>Back To Your Notes</h3>
                <button className='btn' onClick={loginButton}>
                    <FaSignInAlt /> Login
                </button>
            </div>
            <div className="homepage-card">
                <h3>Start A New Notebook</h3>
                <button className='btn' onClick={registerButton}>
                    <FaUser /> Register
                </button>
            </div>
        </section>
    </>
  )
}

export default Homepage
