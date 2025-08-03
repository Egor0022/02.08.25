
function Contacts ({ contacts, deleteBtn }) {
   return (
            <div>
                <ul>
                    {contacts.map(({name, id, number}) => (
                        <li id={id}>
                            {name}: {number} <button onClick={() => deleteBtn(id)}>Delete</button>
                        </li>
                    ))}
                </ul>
            </div>

        )
}


export default Contacts