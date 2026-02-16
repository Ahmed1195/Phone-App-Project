import style from "./styles.module.css";
import Button from "../Button/Button";

// here it suppose to take style from index.css cause of
// important but it will take from styles.module.css cause
// i import this style file and i give it a class name
// (style.listInfo) =>> the style i want to give it to it )

const UserInfo = ({
  name,
  age,
  gender,
  city,
  deleteUser,
  id,
  selectedUser,
}) => {
  return (
    <div className={style.listInfo}>
      <ul>
        <li>
          <span>name</span> : {name}
        </li>
        <li>
          <span>age</span> : {age}
        </li>
        <li>
          <span>gender</span> : {gender}
        </li>
        <li>
          <span>City</span> : {city}
        </li>
      </ul>
      <div className={style.actionsBtn}>
        <Button onClick={() => selectedUser(id)}>Edit</Button>
        <Button
          variant="dangerous"
          style={{ marginLeft: "5px" }}
          onClick={() => deleteUser(id)}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};
export default UserInfo;

// const UserInfo = (props) => {
//   return (
//     <div className={style.listInfo}>
//       <ul>
//         <li>Name : {props.name}</li>
//         <li>Age : {props.age}</li>
//         <li>Gender : {props.gender}</li>
//         <li>Address : {props.address}</li>
//       </ul>
//     </div>
//   );
// };
