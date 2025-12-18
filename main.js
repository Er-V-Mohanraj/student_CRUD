import StudentCard from "./Studentcard";
import { useState } from "react";
import datas from "./datas.json";
function Main() {
    const [list,setList] = useState(datas)
    const [student,setStudent]=useState({});
    const [name,setName]=useState("unknown");
    const [age,setage]=useState(0);
    const [dept,setDept] = useState("unknown");
    // const [search,setSearch] = useState("");
    function handleSubmit(e){
       e.preventDefault();
       if(!validate()){
        return;
       }
       const datas={
        name:name,
        age:age,
        dept:dept
       }
       setList([...list,{id:(list.length+1),name:name,age:age,department:dept}])
       console.log(list);
    }
    
    function validate(){
      if(name==="unknown"){
        alert("enter name");
        return false;
      }
      if(age===0){
        alert("enter age");
        return false;
      }
      if(dept==="unknown"){
        alert("dept is empty");
        return false;
      }
      return true;
    }
    
 function handledelete(id){
    const a = list.filter((data)=> data.id!=id)
     setList(a);
 }
 function handleSearch(e){
  console.log(e.target.value);
  
  if(e.target.value===""){
    setList(datas);
    return;
  }
    let li=list.filter((a)=>a.name.includes(e.target.value));
    setList(li);
    console.log(list);

 }
  return (
    <>
    <div className="card-conatainer">
           {list.map((data)=>(
              <StudentCard name={data.name} age={data.age} dep={data.department} key={data.id} del={handledelete} id={data.id}/>
            ))}
      </div>
      <div className='form-add'>
        <h3>ADD STUDENT</h3>
    <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder='enter name' onChange={(e)=>{setName(e.target.value) }}/>
        <input type="text" placeholder='enter age' onChange={(e)=>{setage(Number(e.target.value))}}/>
        <input type="text" placeholder='enter department' onChange={(e)=>{setDept(e.target.value)}}/>
        <div className='btns'>
        <button type="submit">ADD</button>
        <button type='reset'>CLEAR</button>
        </div>
    </form>
     <input type="text" placeholder="search...." onChange={(e)=>handleSearch(e)}/>
    </div>
    </>
  );
}

export default Main;