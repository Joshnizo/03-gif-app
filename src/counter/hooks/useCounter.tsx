import { useState } from "react";

//vale la pena expresar que tipo de dato estamos esperando en las props
export const useCounter = (initialValue: number = 5) => {
  const [counter, setCounter] = useState(initialValue);

  const handleAdd = () => {
    setCounter(counter + 1);
  };

  const handleSubstract = () => {
    setCounter((prevState) => prevState - 1);
  };

  const handleReset = () => {
    setCounter(initialValue);
  };
  return {
    //properties
    counter,
    handleAdd,
    handleSubstract,
    handleReset
    //methods or actions
  };
};
