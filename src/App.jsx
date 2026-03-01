import { useState } from "react";
import { URL } from "./constants";

function App(){
  const[question , setQuestion] = useState("");
  const[result , setResult] = useState(undefined)

  const payload = {
    "contents": [
      {
        "parts": [
          {
            "text": question
          }
        ]
      }
    ]
  }

  const askQuestion = async() => {
    let response = await fetch(URL,{
      method:"POST",
      body:JSON.stringify(payload)
    })

    response = await response.json();
    //console.log(response.candidates[0].content.parts[0].text);
    setResult(response.candidates[0].content.parts[0].text);
  }
  return(
    <div className="grid grid-cols-5 h-screen text-center">
      <div className="col-span-1 bg-zinc-800">

      </div>
      <div className="col-span-4">
        <div className="container h-110">
          <div className="text-white">{result}
          </div>
        </div>
        <div className="bg-zinc-800 w-1/2 text-white m-auto border-none rounded-4xl">
          <input type="text" placeholder="Ask me anything ..."
          className="text-white p-4 w-[80%] m-2 rounded-lg border-none outline-none" 
          value={question}
          onChange={(event)=>setQuestion(event.target.value)}/>
          <button className="p-2 rounded-lg cursor-pointer"
          onClick={askQuestion}>Ask</button>
        </div>
      </div>
    </div>
  )
}

export default App;