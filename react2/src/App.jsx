
import React from 'react'

const App = () => {
    const arr = [ 10, 20, 30];
  return (
     
     <div>
      {arr.map(function(){
        return "hello"
      })}
     </div>
  )
}

export default App