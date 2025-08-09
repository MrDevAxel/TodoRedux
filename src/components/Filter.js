// src/components/Filter.js
import React from "react";
import { useDispatch } from "react-redux";
import { setFilter } from "../redux/actions";

function Filter() {
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(setFilter("ALL"))}>Toutes</button>
      <button onClick={() => dispatch(setFilter("DONE"))}>Faites</button>
      <button onClick={() => dispatch(setFilter("NOT_DONE"))}>Non faites</button>
    </div>
  );
}

export default Filter;
