import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


// import { useEffect, useState } from "react";

// function App(){

//   const [fetching,setFetching]=useState([]);

//   useEffect(()=>{
//     async function fetchData() {
//       try{
//         let response = await fetch("https://dummyjson.com/quotes");
//         let data = await response.json();
//         console.log(data);
//         setFetching(data.quotes);
//       }
//       catch(err){
//         console.log("Error is ",err);
//       }
//     }
//     fetchData();
//   },[]);


//   return (
//     <div>
//       {fetching.slice(0, 10).map((item) => (
//         <h1 key={item.id}>{item.id}-{item.quote}</h1>
//       ))}
//     </div>
//   );
 
// }


// export default App;