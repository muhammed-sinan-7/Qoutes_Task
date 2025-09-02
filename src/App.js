import { useEffect, useState } from "react";

function App(){
  const [quotes,setQuotes]= useState([]);

  useEffect(()=>{
   async function fetchData() {
      let response = await fetch("https://dummyjson.com/quotes");
      let data = await response.json();
      console.log(data);
      setQuotes(data.quotes);
   }

   fetchData();
  },[]);

return(
  <div>
    {quotes.slice(0,10).map((item)=>(
      <h1 key={item.id}> {item.id} - {item.quote}</h1>
    ))}
  </div>
)
}
export default App;