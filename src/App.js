
import {Component} from "react"
import DestinationSearch from "./components/DestinationSearch/DestinationSearch.jsx"
import "./App.css"

const DestinationList = [
  {
    UniqueId:1,
    Name:"Melaka Mosque",
    ImageUrl:"/assets/Images/melaka-mosque.png"
  },
  {
    UniqueId:2,
    Name:"Shrubland",
    ImageUrl:"/assets/Images/shrubland.png"
  },
  {
    UniqueId:3,
    Name:"New York",
    ImageUrl:"/assets/Images/new-york.png"
  },
  {
    UniqueId:4,
    Name:"Escarpment",
    ImageUrl:"/assets/Images/escarpment.png"
  },
  {
    UniqueId:5,
    Name:"Westminster Abbey",
    ImageUrl:"/assets/Images/westminster-abbey.png"
  },
  {
    UniqueId:6,
    Name:"South Downs National Park",
    ImageUrl:"/assets/Images/south-downs-national-park.png"
  },
  {
    UniqueId:7,
    Name:"National Historic Site",
    ImageUrl:"/assets/Images/national-historic-site.png"
  },
  {
    UniqueId:8,
    Name:"Tower Bridge",
    ImageUrl:"/assets/Images/tower-bridge.png"
  },
  {
    UniqueId:9,
    Name:"Arc Here",
    ImageUrl:"/assets/Images/arc-here.png"
  },
  {
    UniqueId:10,
    Name:"Steeple",
    ImageUrl:"/assets/Images/steeple.png"
  },
  {
    UniqueId:11,
    Name:"Glaciokarst",
    ImageUrl:"/assets/Images/glaciokarst.png"
  },
  {
    UniqueId:12,
    Name:"Parco Nazionale delle Cinque Terre",
    ImageUrl:"/assets/Images/parco-nazionale-delle-cinque-terre.png"
  },
]

class App extends Component {
  state={SearchDestination : ""}
  Search = (Event) => {
    this.setState({SearchDestination : Event.target.value})
  }
  render() {
    const {SearchDestination} = this.state
    const FilteredSearchDestination = DestinationList.filter(Place =>(
      Place.Name.toLowerCase().includes(SearchDestination.toLowerCase())
    ))
    return (
      <div className="container1">
        <div className="container2">
          <div className="container3">
            <h1 className="title">Destination Search</h1>
            <div className="search-container">
              <input type="search" className="search-input" placeholder="Search" onChange={this.Search}/>
              <img src="/assets/Images/destinations-search-icon.png" alt="search" className="search-image" />
            </div>
            {FilteredSearchDestination.length > 0 ? 
            <>
              <ul className="destinations-container">
                {
                  FilteredSearchDestination.map((Monument) => (
                    <DestinationSearch DestinationList={Monument} key={Monument.UniqueId}/>
                  ))
                }
              </ul>
            </> : 
            <h1 style={{fontFamily:"Roboto",fontSize:"20px",fontWeight:"bold",color:"gray"}}>No Search Results Found</h1>}
          </div>
        </div>
      </div>
    )
  }
}

export default App