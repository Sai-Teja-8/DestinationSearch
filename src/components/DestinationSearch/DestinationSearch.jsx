
import "./DestinationSearch.css"


const DestinationSearch = (props) => {
    const {DestinationList} = props;
    const {Name,ImageUrl} = DestinationList;
    return (
        <li className="container">
            <img src = {ImageUrl} alt="monument" className="image"/>
            <p className="name">{Name}</p>
        </li>
    )
}

export default DestinationSearch