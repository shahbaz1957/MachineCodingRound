import  { useEffect, useRef, useState } from "react";

function App() {
  const [inputValue , setInputValue] = useState("");
  const [ suggestion , setSuggestion] = useState([]);
  const timerRef = useRef(null)

  const handleInputField = (e)=>{
    e.preventDefault();
    const value = e.target.value;
    setInputValue(value);
    if(value === ""){
      setSuggestion([]);
    }
  }
  useEffect(()=>{
    const detDataFromApi = async()=>{
      const data = await fetch(`https://dummyjson.com/products/search?q=${inputValue}`)
      const jsonData = await data.json()
      setSuggestion(jsonData.products)
    }
    if(timerRef.current){
      clearTimeout(timerRef.current)
    }

    if (inputValue === "") {
      return;
    }

    timerRef.current = setTimeout(()=>{
      detDataFromApi()
    }, 700)
    return () => clearTimeout(timerRef.current);
  }, [inputValue])

  return (
    <div className=" bg-gray-900 text-gray-500 min-h-screen flex flex-col items-center">
      <h1 className="font-bold text-3xl mt-20 text-gray-300">Dynamic Searchbar </h1>
      <div className="mt-10 w-full max-w-md px-4">
        <input
          className="w-full border border-gray-700 rounded-lg px-4 py-2 bg-gray-800 text-white focus:outline-none focus:border-gray-500"
          type="text"
          placeholder="Search Here..."
          onChange={handleInputField}
          value={inputValue}
        />
        
        {suggestion.length > 0 &&  inputValue.trim().length !== 0 &&(
           <div className="mt-2 w-full bg-gray-700 rounded-lg overflow-hidden text-black">
            {
              suggestion.map((productsData) =>(
                <p key={productsData.id} className="px-4 py-2 cursor-pointer border-b border-gray-300 last:border-none text-gray-400">
                  {productsData.title}
                </p>
              ))
            }
            {console.log(suggestion)}
           </div>
        )}
      </div>
    </div>
  );
}

export default App;
