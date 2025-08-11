import {useState} from 'react'
import {useNavigate} from 'react-router-dom'

const MailboxForm = ({addBox}) => {
    const [owner, setOwner] = useState('')
    const [boxSize, setBoxSize] = useState('Small')

    const navigate = useNavigate()

    const handleSubmit = (event) => {
        event.preventDefault()
        addBox({owner, boxSize})
        navigate('/mailboxes')
    }

    return(
        <>
        <h1>New Mailbox</h1>
        <form onSubmit={handleSubmit}>
            <label>Enter a Boxholder:</label>
            <input type="text" placeholder="Boxholder name" value={owner} onChange={(event) => setOwner(event.target.value)}/>

            <label>ESelect a Box Size:</label>
            <select value={boxSize} onChange={(event) => setBoxSize(event.target.value)}>
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
            </select>

            <button type="sumbit">Submit</button>
        </form>
        </>
    )
}
export default MailboxForm