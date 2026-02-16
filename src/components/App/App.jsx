import { useState, useEffect, useCallback } from "react";
import { UserList, Button, Modal, InputText } from "../UI";
import { Container, Header } from "../layout";
import { UserForm } from "../Forms";
import { LoadingHandler } from "../wrapper";
import axios from "axios";
import "./styles.css";

const App = () => {
  const [usersList, setUsersList] = useState();
  const [selectedUser, setSelectedUser] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();

  const modalHandler = () => {
    setShowModal((e) => {
      return !e;
    });
  };
  const saveUserHandler = async (formData, operationType) => {
    if (operationType === "insert") {
      setLoading(true);
      try {
        const res = await axios.post("http://localhost:3000/users", {
          ...formData,
        });
        console.log(res);
        setUsersList([...usersList, res.data]);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    } else {
      const updateduser = usersList.map((el) => {
        if (el.id === formData.id) {
          return formData;
        } else {
          return el;
        }
      });
      setUsersList(updateduser);
      try {
        await axios.patch(`http://localhost:3000/users/${formData.id}`, {
          ...formData,
        });
      } catch (error) {
        setError(error.message);
      }
    }
    modalHandler();
  };

  const deleteUserHandler = useCallback(
    async (id) => {
      const deleteUser = usersList.filter((el) => el.id != id);
      setUsersList(deleteUser);
      try {
        axios.delete(`http://localhost:3000/users/${id}`);
      } catch (error) {
        setError(error.message);
      }
    },
    [usersList]
  );

  const selectedUserHandler = useCallback(
    (id) => {
      const selectedUser = usersList.find((el) => el.id == id);
      setSelectedUser(selectedUser);
      modalHandler();
    },
    [usersList]
  );

  useEffect(() => {
    if (!showModal && Object.keys(selectedUser).length > 0) {
      setSelectedUser({});
    }
  }, [selectedUser, showModal]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/users");
        // console.log(res);
        // console.log(res.data);
        setUsersList(res.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <Container style={{ fontSize: "25px" }}>
      <Header>Phone App Project </Header>
      <InputText
        placeholder="filter by name"
        name="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "30%", marginTop: "10px", marginBottom: "10px" }}
      />

      <Button onClick={modalHandler} style={{ marginBottom: "10px" }}>
        Add New User
      </Button>

      <Modal showModal={showModal} onClick={modalHandler}>
        <UserForm
          saveUserHandler={saveUserHandler}
          selectedUser={selectedUser}
        />
      </Modal>

      <LoadingHandler loading={loading} error={error}>
        <UserList
          list={usersList}
          deleteUser={deleteUserHandler}
          selectedUser={selectedUserHandler}
          search={search}
        />
      </LoadingHandler>
    </Container>
  );
};
export default App;
