import { useState, useEffect } from "react";
import { Form, Button, InputText, SelectOptions } from "../UI";

const UserForm = ({ saveUserHandler, selectedUser }) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    city: "",
  });

  const inputHandler = (e) => {
    const inputName = e.target.name;
    const inputValue = e.target.value;
    setFormData({ ...formData, [inputName]: inputValue });
  };
  const onSubmitHandler = (e) => {
    e.preventDefault();
    let operationType = "";
    if (formData.id) {
      operationType = "edit";
    } else {
      operationType = "insert";
    }
    saveUserHandler(formData, operationType);
  };

  useEffect(() => {
    if (Object.keys(selectedUser).length > 0) {
      setFormData(selectedUser);
    }
    return () => {
      setFormData({
        name: "",
        age: "",
        gender: "",
        city: "",
      });
    };
  }, [selectedUser]);

  return (
    <Form onSubmit={onSubmitHandler} style={{ marginBottom: "10px" }}>
      <InputText
        placeholder="name"
        name="name"
        onChange={inputHandler}
        value={formData.name}
      />
      <InputText
        placeholder="age"
        name="age"
        onChange={inputHandler}
        value={formData.age}
      />

      <SelectOptions
        options={["Male", "Female"]}
        name="gender"
        onChange={inputHandler}
        value={formData.gender}
      />
      <InputText
        placeholder="City"
        name="city"
        onChange={inputHandler}
        value={formData.city}
      />
      <Button variant="primary">save</Button>
    </Form>
  );
};
export default UserForm;
