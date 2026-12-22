import { useLocation } from 'react-router'

function Detail(){
    const location = useLocation()
    console.log(location)
    return <span>hello</span>
}

export default Detail