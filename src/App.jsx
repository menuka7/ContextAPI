import Box1 from "./Box1";

function App() {
  let x = 100;


  const  getData=(name)=>{
    console.log(name)
  }


  return (
    <div>
      <h1> App-{x}</h1>

      <Box1   x={x}  getData={getData} />
    </div>
  );
}

export default App;

// state management

// App
// box1
// box2
// box3  


// props drilling 
