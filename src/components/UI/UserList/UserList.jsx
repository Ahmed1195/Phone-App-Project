import UserInfo from "../UserInfo/UserInfo";
import { memo } from "react";

const UserList = ({ list, deleteUser, selectedUser, search }) => {
  console.log("User List #############");
  let listOfNames =
    list !== undefined && list.length > 0 ? (
      list
        .filter((el) =>
          el.name.startsWith(
            search ? search.toUpperCase() : search.toLowerCase()
          )
        )
        .map((el) => {
          return (
            <UserInfo
              key={el.id}
              id={el.id}
              name={el.name}
              age={el.age}
              gender={el.gender}
              city={el.city}
              deleteUser={deleteUser}
              selectedUser={selectedUser}
              search={search}
            />
          );
        })
    ) : (
      <p>There are no users to show</p>
    );
  return <div className="list">{listOfNames}</div>;
};

export default memo(UserList);
