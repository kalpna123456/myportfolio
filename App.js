// import './App.css';
// import Home from "./home";
// import About from "./about";
// import Contact from "./contact";
// import { Routes,Route ,Link } from 'react-router-dom';
// import { useState } from 'react';


// function App() {
//   const [name,setName]=useState("");
//   const sendData=async(e)=>{
//     e.preventDefault();

//     const res =await fetch("http://localhost:9000/contact",{
//       method:"POST",
//       headers:{
//           "Content-Type":"application/Json"

//       },
//       body:JSON.stringify({name}),

//     });
//     const data = await res.text();
//     console.log(data);
//   }


// fetch("http://localhost:9000/contact",{
//   method:"POST",
//   headers:{
//     "Content-Type":"application/Json"
//   },
//   body:JSON.stringify({
//     name:"kapu",
//     email:"rest@gmail.com",
//     message:"hello!mirchwani",
//   })

// })
// .then(res=>res.json())
// .then(data=>console.log(data));

//   return (
//     <div className="App">
//   <header>
//           <div className='logo'><h3>kalpna devi.</h3></div>

//            {/* Navbar */}
//       <nav className="navbar">
//         <Link to="/">Home</Link>
//         <Link to="/about">About</Link>
//         <Link to="/contact">Contact</Link>
//       </nav>
//     </header>

//     {/* page */}
//     <Routes>
//       <Route  path='/' element={<Home/>}/>
//       <Route path='/about' element={<About/>}/>
//       <Route path='/contact' element={<Contact/>} />
//     </Routes>

//     </div>
//   );
// }

// export default App;

import './App.css';
import Home from "./home";
import About from "./about";
import Contact from "./contact";
import { Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';

function App() {
  const [name, setName] = useState("");

  const sendData = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:9000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    const data = await res.text();
    console.log(data);
  };

  return (
    <div className="App">
      <header>
        <div className='logo'><h3>kalpna devi.</h3></div>

        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact sendData={sendData} setName={setName} />} />
      </Routes>
    </div>
  );
}

export default App;
