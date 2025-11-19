import React, { useState } from "react";
import { FaRegTrashCan } from "react-icons/fa6";
import Loader from "./Loader";

function TodoCard({ title, id, handleDelete }) {
  let [deleteStatus, setDeleteStatus] = useState(false);
  function handleDeleteClick() {
    setDeleteStatus(true);
    handleDelete(id);
  }
  return (
    <>
      <div className="border border-neutral-200 rounded-lg p-2 box-border flex items-center justify-between mt-2">
        <p className="text-[15px]">{title}</p>
        <button
          onClick={handleDeleteClick}
          className="text-neutral-500 hover:text-red-500"
        >
          {deleteStatus ? <Loader /> : <FaRegTrashCan />}
        </button>
      </div>
    </>
  );
}

export default TodoCard;
