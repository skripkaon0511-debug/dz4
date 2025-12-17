import { useState } from 'react'
import { faqData } from './faqData'
import AccordionItem from './components/AccordionItem'
import './App.css'

function App() {
  const [openItemId, setOpenItemId] = useState(null);
  const handleToggleItem = (itemId) => {
    setOpenItemId((openId) => (openId === itemId ? null : itemId));
  }

  return (
    <>
      <div className='main'>
        <h1>Часто задаваемые вопросы</h1>
        <div>
          {faqData.map((item) => (
            <AccordionItem key={item.id} itemData={item} onToggle={handleToggleItem} isOpen={openItemId === item.id}/>
          ))}
        </div>
      </div>
      
    </>
  )
}

export default App
