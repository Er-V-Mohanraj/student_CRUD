
function StudentCard({name,age,dep,del,id}){
  return (
    <div className="card">
       <h2 id="name">name : {name}</h2>
       <div className="details">
       <h2>age : {age}</h2>
       <h3>department : {dep}</h3>
       </div>
       <button className="delbtn" onClick={()=>del(id)}>delete</button>
    </div>
  );
}
export default StudentCard;