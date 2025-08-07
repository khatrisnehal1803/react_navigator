
import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from './AuthContext'

// eslint-disable-next-line react/prop-types
function PrivatePage({ children }) {

    const { token } = useContext(AuthContext)


    if (!token) {
        return <Navigate to={"/Login"} />
    }
    else {
        return children

    }
}

export default PrivatePage