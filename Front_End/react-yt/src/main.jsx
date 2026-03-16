import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AddMedicine from './AddMedicine.jsx'


createRoot(document.getElementById('root')).render( 

  <StrictMode> 

    <AddMedicine /> 
    
  </StrictMode>,
)
