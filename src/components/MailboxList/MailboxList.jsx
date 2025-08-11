import {Link} from 'react-router-dom'
const MailboxList = ({mailboxes = []}) => {
    return(
        <>
        <h1>Mailbox List</h1>
        <section>
            {
                mailboxes.map((mailbox) => (
                    <Link to={`/mailboxes/${mailbox._id}`}>Mailbox{mailbox._id} </Link>
                ))
            }
        </section>
        </>
    )
}
export default MailboxList