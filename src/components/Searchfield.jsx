import "./Searchfield.css";
export default function Searchfield({handleinput, filter}) {

    return (
        <div className="search-field">
            <input type="search" placeholder= "Type to search..." value= {filter} onChange={handleinput} />
            <button type="button">Search</button>
        </div>
    )
}