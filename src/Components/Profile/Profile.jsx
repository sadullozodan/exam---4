import { useNavigate } from "react-router";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div>
      <button onClick={() => navigate(-1)}>back</button>
      <h1>Profile</h1>
    </div>
  );
}
