import React from "react";
import { useContext } from "react";
import { ValueContext } from "./context/ValueProvider";

function Box3() {
  const { val, setVal } = useContext(ValueContext);

  return (
    <div>
      <h1>Box3  {val}</h1>
      <button
        onClick={() => {
          setVal(val + 1);
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          setVal(val - 1);
        }}
      >
        Decrement
      </button>
    </div>
  );
}

export default Box3;
