import { useState,useEffect } from "react"
class Car{
  constructor(name){
    this.brand=name
  }
  present(){
    if( this.brand!==undefined)
      return 'I have a '+this.brand.charAt(0).toUpperCase()+this.brand.slice(1)
    else{
      return 'I have a '
    }
  }
}
const mycar=new Car()
function App() {
  const [text, setText] = useState("");
  
  useEffect(() => {
    const input = document.getElementById("name");
    
    const handleInput = () => {
      setText(input.value)
      mycar.brand=input.value
    };
    
    input.addEventListener("input", handleInput);
  });
  return (
    <div className="App">
      <p>{mycar.present()}</p>
    </div>
  );
}

export default App;
