import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import NavBar from './components/NavBar/NavBar'
import MailboxForm from './components/MailboxForm/MailboxForm'
import MailboxList from './components/MailboxList/MailboxList'
import MailboxDetails from './components/MailboxDetails/MailboxDetails'

const App = () => {
  const [mailboxes, setMailBoxes ] = useState([])

  function addBox(formData){
    const id = mailboxes.length + 1
    const newMailbox = {
      _id: id,
      boxOwner: formData.owner,
      boxSize: formData.boxSize
    }
    setMailBoxes((currentMailboxes) => [...currentMailboxes, newMailbox])
  }

  return(
    <>
    <Router>
      <NavBar/>
      <Routes>
        <Route path='/' element={<main><h1>Post Office</h1></main>}/>
        <Route path='/mailboxes' element={<MailboxList mailboxes={mailboxes} />}/> 
        <Route path='/new-mailbox' element={<MailboxForm  addBox={addBox}/>}/> 
        <Route path='/mailboxes/:mailboxId' element={<MailboxDetails mailboxes={mailboxes}/>}/> 
      </Routes>
    </Router>
    </>
  )
}

export default App