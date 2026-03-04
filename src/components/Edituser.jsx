import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUpdateUserMutation } from "../components/features/users/userApi";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [updateUser] = useUpdateUserMutation();

  const [name, setName] = useState("");

  const handleUpdate = async () => {
    await updateUser({ id, name });
    navigate("/dashboard");
  };

  return (
    <div>
      <input onChange={(e) => setName(e.target.value)} placeholder="New Name" />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default EditUser;
