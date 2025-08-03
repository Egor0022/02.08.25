

function Filter ({ filter, onFilter }) {
  
    return(
            <div>
            
            <input 
          type="text"
          name="filter"
          value={filter}
          onChange={onFilter}
          placeholder="Search..."/>  
            </div>

        )
}

export default Filter