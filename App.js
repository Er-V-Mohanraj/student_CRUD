
import Main from "./main";
import "./App.css"
import Header from "./header";
import Footer from "./footer";
import { useRef } from "react";
function App() {
    const a = useRef();
    function fun(event){
        a.current.style.color="yellow"
        console.log(a.current.outerHTML);
        
    }
  return (
    //   <div className="containerMain">
    //       <Header />
    //       <div className="content">
    //           <Main />
    //       </div>
    //       <Footer />
    //   </div>
    <>
    <div  ref={a}>
<input type="text" placeholder="search..." onChange={(e)=>fun(e)} ref={a}/>
    </div>
    </>
  );
}

export default App;
