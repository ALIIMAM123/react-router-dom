import {Navigate,Outlet} from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({allowedRoles,redirectTo='/login'}) => {
    // condition check
    let role = 'admin'
    const {token} = useSelector((state) => state?.auth);


    // If token is not available
    if(!token){
        return <Navigate to ={redirectTo} replace />
    }

    //  If user has not valid role
    if(allowedRoles && !allowedRoles.includes(role)){
        return <Navigate to ='/unauthorized' replace />;
    }

    return <Outlet />

}

export default ProtectedRoute;