import {useParams} from 'react-router-dom'

const MailboxDetails = ({mailboxes}) => {
    const {mailboxId} = useParams()
    const selectedMailbox = mailboxes.find((mailbox) => mailbox._id === Number(mailboxId))
    return (
        <>
            <h1>Mailbox {selectedMailbox._id}</h1>
            <h3>Details</h3>
            <p>Boxholder: {selectedMailbox.boxOwner}</p>
            <p>Box Size: {selectedMailbox.boxSize}</p>
        </>
    )
}

export default MailboxDetails